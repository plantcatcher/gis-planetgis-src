import { useEffect, useId, useState } from 'react';
import { isWeather, isOcean, type Slug } from './catalog';
import { WeatherScene } from './WeatherScene';
import { OceanScene } from './OceanScene';
import { daylight, format, island, isSun, sky, type Terrain } from './model';
import { useClassText } from './progress';

interface Props {
  slug: Slug;
  value: number;
  pass: number;
  predicting?: boolean;
}

// 平滑过渡只作用于图形，水深与测验始终按操作后的精确数值判定。
function useWater(target: Terrain) {
  const [water, setWater] = useState(target);
  const { sea, pool, gate, stilts } = target;
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setWater({ sea, pool, gate, stilts });
      return;
    }
    if (sea === water.sea && pool === water.pool && gate === water.gate && stilts === water.stilts) return;
    const start = performance.now();
    const duration = Math.abs(sea - water.sea) >= 4 ? 950 : 360;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const mix = (a: number, b: number) => a + (b - a) * t * t * (3 - 2 * t);
      setWater(
        t === 1
          ? { sea, pool, gate, stilts }
          : {
              sea: mix(water.sea, sea),
              pool: mix(water.pool, pool),
              gate: mix(water.gate, gate),
              stilts: mix(water.stilts, stilts),
            },
      );
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [sea, pool, gate, stilts]);
  return water;
}

function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0v-22" stroke="#744737" strokeWidth="4" />
      <path d="M0-42 -11-21 -6-22 -15-7 14-7 6-22 11-21Z" fill="#176557" />
      <path d="M0-42V-7H14L6-22 11-21Z" fill="#438c67" />
    </g>
  );
}

function House({ x, y, s = 1, roof = '#ce5041' }: { x: number; y: number; s?: number; roof?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-15 0V-23L-5-36 17-24V0Z" fill="#fffbeb" />
      <path d="M4-24H17V0H4Z" fill="#e4bc89" />
      <path d="M-19-22 -6-37H9L21-22H3L-6-33 -15-22Z" fill={roof} />
      <path d="M-10 0v-14h8V0M8-17h5v8H8Z" fill="#31516b" />
      <path d="M-12-20h5v4h-5Z" fill="#8ac8df" />
    </g>
  );
}

function Pin({ x, y, top, label }: { x: number; y: number; top: number; label: string }) {
  const w = label.length > 7 ? 136 : 118;
  return (
    <g>
      <path d={`M${x} ${top}V${y}`} stroke="#344f65" strokeDasharray="4 5" strokeWidth="2" />
      <circle cx={x} cy={y - 2} r="3.5" fill="#294562" />
      <rect x={x - w / 2} y={top - 20} rx="11" width={w} height="40" fill="#fff" fillOpacity=".96" />
      <text x={x} y={top + 8} fontSize="22" fontWeight="700" textAnchor="middle" fill="#172f43">
        {label}
      </text>
    </g>
  );
}

// 雨滴撞击点与剖面共用同一条山脊折线。只描出落点以下的下坡路径。
const ridge = [
  [320, 230],
  [358, 155],
  [376, 135.5],
  [410.4, 101],
  [430, 114],
  [457, 157],
  [496, 188],
];

function waterPath(percent: number) {
  const x = 7.2 * percent;
  const i = ridge.findIndex((point) => point[0] >= x);
  const [x0, y0] = ridge[i - 1];
  const [x1, y1] = ridge[i];
  const y = y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  const downhill = percent < 57 ? [...ridge.slice(0, i).reverse(), [259, 230]] : [...ridge.slice(i), [549, 188]];
  return `M${x} 57V${y - 7} L` + downhill.map(([a, b]) => `${a} ${b - 7}`).join(' ');
}

function Island({ slug, value, pass, predicting }: Props) {
  const tr = useClassText();
  const id = 'coast' + useId().replace(/:/g, '');
  const target = island(slug, value, pass, predicting);
  const { sea, gate, pool, stilts } = useWater(target);
  const y = (h: number) => 272 - h * 21;
  const g = y(gate);
  const slope = `M-10 318 L53 298 128 ${g} 152 ${g} 208 230 ${ridge.join(' ')} 599 188 681 296 730 307`;
  const basin = slug === 'rain' || slug === 'lake';
  const weather = (slug === 'rain' && value > 0) || slug === 'ridge';
  const marker = [
    [262, 230],
    [548, 188],
    [376, 135.5],
  ][value];
  const description = tr(
    `海面海拔 ${target.sea} 米，出口高 ${target.gate} 米，左侧水深 ${format(target.pool - 2)} 米，右侧水深 ${Math.max(0, target.sea - 4)} 米`,
  );
  return (
    <svg
      className="geo-scene"
      role="img"
      aria-label={description}
      viewBox="0 0 720 350"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id + 'sky'} x2="0" y2="1">
          <stop stopColor={weather ? '#a9cbdf' : '#a5ddf3'} />
          <stop offset=".62" stopColor={weather ? '#e6efed' : '#fff3d2'} />
        </linearGradient>
        <linearGradient id={id + 'rock'} x2="0" y2="1">
          <stop stopColor="#ebbe81" />
          <stop offset="1" stopColor="#965740" />
        </linearGradient>
        <linearGradient id={id + 'water'} x2="0" y2="1">
          <stop stopColor="#14bacc" />
          <stop offset="1" stopColor="#0967a6" />
        </linearGradient>
        <clipPath id={id + 'air'}>
          <path d={slope + 'V0H-10Z'} />
        </clipPath>
        <clipPath id={id + 'land'}>
          <path d={slope + 'V355H-10Z'} />
        </clipPath>
        <path id={id + 'cloud'} d="M-46 0Q-44-13-26-12C-22-35 7-37 13-16Q28-23 34-10Q48-9 50 0Z" />
      </defs>
      <rect width="720" height="350" fill={`url(#${id}sky)`} />
      <circle cx="635" cy="69" r="47" fill="#ffe7a8" opacity=".55" />
      <circle cx="635" cy="69" r="34" fill="#ffbf50" />
      <g fill="#fff" opacity=".8">
        <use href={'#' + id + 'cloud'} transform="translate(39 94) scale(.8)" />
        <use href={'#' + id + 'cloud'} transform="translate(238 60) scale(.6)" />
        <use href={'#' + id + 'cloud'} transform="translate(670 100) scale(.8)" />
      </g>
      <path
        d="M0 205 62 165 97 184 190 125 248 166 306 145 442 199 532 128 571 144 615 122 720 177V300H0Z"
        fill="#91bbba"
        opacity=".36"
      />
      <path d="M0 218Q90 162 186 196T324 193T562 194T720 184V295H0Z" fill="#70a49c" opacity=".37" />
      {!weather && (
        <path
          d="M325 51q9-2 14 6 6-9 15-6m9-11q6-2 10 5 5-7 11-5"
          fill="none"
          stroke="#435d6b"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      <path d={slope + 'V355H-10Z'} fill={`url(#${id}rock)`} />
      <g clipPath={`url(#${id}land)`} strokeLinejoin="round" fill="none">
        {[16, 38, 76, 106, 134, 165, 201].map((n, i) => (
          <path
            key={n}
            transform={`translate(0 ${n})`}
            d={slope}
            stroke={i % 2 ? '#8e503d' : '#f2c588'}
            strokeWidth={i % 2 ? 9 : 13}
            opacity=".38"
          />
        ))}
        <path d={slope} stroke="#667c39" strokeWidth="18" />
        <path d={slope} stroke="#a6c859" strokeWidth="11" />
      </g>
      <Pine x={220} y={230} s={0.76} />
      <Pine x={304} y={230} s={0.96} />
      <Pine x={396} y={116} s={0.73} />
      <Pine x={422} y={109} s={0.93} />
      <Pine x={439} y={128} s={0.52} />
      <Pine x={509} y={188} s={0.82} />
      <Pine x={588} y={188} s={0.62} />
      {!basin && (
        <>
          <House x={246} y={230} />
          <House x={283} y={230} s={0.75} />
        </>
      )}
      {stilts > 0 && (
        <path
          d={`M520 188V${y(4 + stilts)}h56V188m-27 0V${y(4 + stilts)}`}
          stroke="#6a4941"
          strokeWidth="5"
          fill="none"
        />
      )}
      <House x={533} y={y(4 + stilts)} s={0.76} roof="#31679a" />
      <House x={566} y={y(4 + stilts)} roof="#27608a" />
      <g className="geo-boat">
        <g transform={`translate(38 ${y(sea)})`}>
          <path d="M-22-7H21L12 1H-15Z" fill="#845140" />
          <path d="M0-9V-44L-18-9Z" fill="#fff" />
          <path d="M3-9V-34L18-9Z" fill="#ec7854" />
        </g>
      </g>
      <g clipPath={`url(#${id}air)`}>
        {[
          [0, 140, sea],
          [140, 411, pool],
          [411, 720, sea],
        ].map(([l, r, h], i) =>
          i === 1 && h <= 2 ? null : (
            <g key={l}>
              <rect x={l} y={y(h)} width={r - l} height={352 - y(h)} fill={`url(#${id}water)`} opacity=".8" />
              <path d={`M${l} ${y(h)}H${r}`} stroke="#effffc" strokeWidth="3" />
              <g className="geo-ripples" stroke="#c6ffff" strokeWidth="2" strokeLinecap="round" opacity=".6">
                {Array.from({ length: 24 }, (_, j) => (
                  <path
                    key={j}
                    d={`M${l + ((j * 67 + 8) % (r - l - 20))} ${y(h) + 8 + ((j * 23) % 87)}h${(j % 3) * 4 + 5}`}
                  />
                ))}
              </g>
            </g>
          ),
        )}
      </g>
      {slug === 'rain' && weather && (
        <g stroke="#3387b0" strokeWidth="3" opacity=".8" className="geo-rain">
          {Array.from({ length: Math.ceil(value / 5) }, (_, i) => (
            <path key={i} d={`M${166 + ((i * 83) % 190)} ${30 + ((i * 31) % 105)}l-4 12`} />
          ))}
        </g>
      )}
      {slug === 'ridge' && (
        <g>
          <use href={'#' + id + 'cloud'} transform={`translate(${value * 7.2} 50)`} fill="#f9fdff" />
          {predicting && (
            <path
              d={`M${value * 7.2} 57v40`}
              stroke="#007dab"
              strokeWidth="4"
              strokeDasharray="5 6"
              className="geo-rain"
            />
          )}
          {!predicting && (
            <path
              d={waterPath(value)}
              stroke="#087ba2"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="8 11"
              className="geo-flow"
            />
          )}
        </g>
      )}
      <Pin x={133} top={53} y={g} label={tr((slug === 'lake' ? '出口 ' : '山口 ') + format(target.gate) + ' 米')} />
      <Pin x={265} top={119} y={230} label={tr(basin ? '池底 2 米' : 'A 镇 2 米')} />
      <Pin x={550} top={slug === 'pier' ? 53 : 88} y={188} label={tr('B 镇 4 米')} />
      {slug === 'town' && (
        <>
          <Pin x={380} top={46} y={135.5} label={tr('C 地 6.5 米')} />
          {!predicting && marker && (
            <g transform={`translate(${marker[0]} ${marker[1]})`}>
              <path d="M0 0v-60" stroke="#133043" strokeWidth="5" />
              <path d="M1-60H42L30-47 42-34H1Z" fill="#ff5236" stroke="white" strokeWidth="2" />
            </g>
          )}
        </>
      )}
    </svg>
  );
}

function Solar({ slug, value }: Props) {
  const tr = useClassText();
  const key = 'sun' + useId().replace(/:/g, '');
  const { latitude, declination, altitude, hours, shadow } = sky(slug, value);
  const angle = ((latitude - declination) * Math.PI) / 180;
  const markerY = -108 * Math.sin((latitude * Math.PI) / 180);
  const markerX = -108 * Math.cos((latitude * Math.PI) / 180);
  const sx = 532 - 116 * Math.sin(angle),
    sy = 218 - 116 * Math.cos(angle);
  const sunset = altitude <= 0;
  return (
    <svg
      className="geo-scene"
      role="img"
      aria-label={tr(`北纬 ${latitude}°，正午太阳高度 ${format(altitude)}°，昼长 ${daylight(hours)}`)}
      viewBox="0 0 720 350"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={key + 'space'} x2="1" y2=".45">
          <stop stopColor="#193866" />
          <stop offset="1" stopColor="#081833" />
        </linearGradient>
        <radialGradient id={key + 'globe'} cx=".24" cy=".34" r=".8">
          <stop stopColor="#5ce1df" />
          <stop offset=".7" stopColor="#236fb5" />
          <stop offset="1" stopColor="#17487b" />
        </radialGradient>
        <clipPath id={key + 'disc'}>
          <circle r="108" />
        </clipPath>
      </defs>
      <rect width="720" height="350" fill={`url(#${key}space)`} />
      {Array.from({ length: 65 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 139) % 720}
          cy={(i * i * 31) % 350}
          r={i % 3 === 0 ? 1.6 : 1}
          fill="#fff"
          opacity=".46"
        />
      ))}
      <circle cx="-35" cy="171" r="87" fill="#ffbf4d" opacity=".16" />
      <circle cx="-35" cy="171" r="74" fill="#ffe199" />
      {[111, 171, 231].map((h) => (
        <path key={h} d={`M48 ${h}h49m-9-6 9 6-9 6`} fill="none" stroke="#ffd674" strokeWidth="2.5" />
      ))}
      <g transform="translate(224 171)">
        <circle r="112" fill="#45bcf3" opacity=".4" />
        <circle r="108" fill={`url(#${key}globe)`} />
        <g clipPath={`url(#${key}disc)`}>
          <g transform={`rotate(${-declination})`} stroke="#c8fbff" strokeWidth="1" strokeOpacity=".45" fill="none">
            {[-79, -47, 0, 47, 79].map((h) => (
              <path key={h} d={`M-108 ${h}H108`} />
            ))}
            {[34, 73].map((r) => (
              <ellipse key={r} rx={r} ry="108" />
            ))}
            <path d="M-108 0H108" strokeWidth="2.5" strokeOpacity=".8" />
          </g>
          <path d="M0-108H109V109H0Z" fill="#07102b" opacity=".76" />
          <path d="M0-108V108" stroke="#c9fcff" strokeDasharray="3 5" opacity=".55" />
        </g>
        <g transform={`rotate(${-declination})`}>
          <path d="M0-136V134" stroke="#f5faff" strokeWidth="2.5" />
          <text y="-141" textAnchor="middle" fill="white" fontSize="19">
            N
          </text>
          <path d={`M${markerX} ${markerY}H${-markerX}`} stroke="#ffd256" strokeWidth="3.5" />
          <circle cx={markerX} cy={markerY} r="6" fill="#ffbc52" stroke="#fff" strokeWidth="2" />
        </g>
      </g>
      <g textAnchor="middle" fill="#f4f9ff" fontSize="22" fontWeight="600">
        <text x="224" y="332">
          {tr(`观察点 · 北纬 ${latitude}°`)}
        </text>
        <text x="532" y="54">
          {tr('地方正午')}
        </text>
        <path d="M400 218a132 132 0 0 1 264 0" fill="none" stroke="#6b85aa" strokeDasharray="4 6" strokeWidth="2" />
        <path d="M391 218H673" stroke="#94c8d0" strokeWidth="4" />
        <path d="M532 218V78" stroke="#c3d5f9" strokeDasharray="4 6" opacity=".65" />
        {!sunset && <path d={`M532 218L${sx} ${sy}`} stroke="#ffd477" strokeWidth="2.5" strokeDasharray="6 4" />}
        <circle cx={sx} cy={sy} r="21" fill="#ffbf4a" opacity=".18" />
        <circle cx={sx} cy={sy} r="12" fill={sunset ? '#ab845b' : '#ffcf67'} />
        {slug === 'shadow' && shadow !== null && (
          <g>
            <path d="M532 218v-72" stroke="#fff" strokeWidth="5" />
            <path d={`M532 218h${shadow * 72}`} stroke="#fb925e" strokeWidth="8" />
            <path d={`M${532 - shadow * 63} 83L${532 + shadow * 72} 218`} stroke="#ffe098" strokeWidth="2" />
          </g>
        )}
        <text x="387" y="281">
          {tr('南')}
        </text>
        <text x="677" y="281">
          {tr('北')}
        </text>
        <text x="532" y="278" fill="#ffde89" fontSize="29">
          {format(altitude)}°
        </text>
        <rect x="395" y="304" width="274" height="10" rx="5" fill="#405278" />
        {hours > 0 && <rect x="395" y="304" width={(274 * hours) / 24} height="10" rx="5" fill="#ffcd67" />}
        <text x="532" y="341" fontSize="20">
          {tr('昼长 ' + daylight(hours))}
        </text>
      </g>
    </svg>
  );
}

export function Scene(props: Props) {
  if (isWeather(props.slug)) return <WeatherScene {...props} slug={props.slug} />;
  if (isOcean(props.slug)) return <OceanScene {...props} slug={props.slug} />;
  return isSun(props.slug) ? <Solar {...props} /> : <Island {...props} />;
}
