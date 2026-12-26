import type { OceanSlug } from './catalog';
import { Cloud, Diagram, type FieldProps, Flow, Label, Pines, WaterLines } from './Diagram';
import { ambient, crossing, current, driftDistance, sample, transport } from './fieldModel';
import { format } from './model';

type Props = FieldProps<OceanSlug>;
const deep = '#0c405f';
const gold = '#ffda66';

function Navigation({ slug, value, predicting }: Props) {
  const ferry = slug === 'ferry';
  const arrival = 360 + 26 * crossing(value).east;
  const bottle = 72 + 36 * driftDistance(value);
  return (
    <Diagram title={ferry ? '渡船在向东横流中的俯视航迹' : '向东的海流和漂流瓶位置'} top="#1988a5" bottom="#075078">
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${48 + i * 48} 0V350 M0 ${30 + 48 * i}H720`} stroke="#99e4ea" opacity=".18" fill="none" />
      ))}
      <WaterLines y={16} n={48} />
      <g fill="#8dbe6f" stroke="#f5dfaa" strokeWidth="10">
        {ferry ? (
          <path d="M-22-20H749V43Q610 60 531 42T350 51Q261 63 192 43T-22 66ZM-22 375H742V307Q661 285 588 303T368 297Q219 272 140 302T-22 296Z" />
        ) : (
          <path d="M-16-10H215L210 22 136 34 111 67 47 58 -20 104ZM740-14H526L565 34 610 40 640 79 740 89Z" />
        )}
      </g>
      <path d="M-10 37 33 18 85 22 115-1H-7ZM668-4 720 36V-5Z" fill="#568b57" />
      <g opacity=".88">
        {[0, 1, 2].map((i) => (
          <Flow
            key={i}
            d={ferry ? `M${529 + i * 14} ${115 + 50 * i}h103` : `M${96 + i * 195} 213h117`}
            color="#8ff9ec"
            width={4}
          />
        ))}
      </g>
      <Label x={ferry ? 582 : 360} y={ferry ? 82 : 42} text={'东流 ' + current + ' 千米/时'} color={deep} />
      {ferry ? (
        <g>
          {[0, 1, 2].map((i) => (
            <Flow key={i} d={`M${105 + i * 13} ${115 + 50 * i}h103`} color="#8ff9ec" width={4} />
          ))}
          <path d="M360 44V66 M360 274V303" stroke="#673e2a" strokeWidth="24" />
          <path d="M360 44V66 M360 274V303" stroke="#edb774" strokeDasharray="3 2" strokeWidth="20" />
          <path d="M360 66V274" stroke="#cefff5" strokeWidth="2.5" strokeDasharray="3 6" />
          <circle cx="360" cy="66" r="8" stroke="#123954" strokeWidth="4" fill={gold} />
          <Label x={361} y={24} text="北岸码头" />
          <Label x={361} y={325} text="南岸出发" />
          <path d="M60 66H44V274H60M44 66H60" stroke="#d9fffa" strokeWidth="3" fill="none" />
          <Label x={76} y={169} text="8 千米" />
          {!predicting && (
            <g>
              <Flow d={`M360 274L${arrival} 66`} width={5} color={gold} />
              <circle cx={arrival} cy={66} r={arrival === 360 ? 14 : 9} fill="none" stroke={gold} strokeWidth="4" />
            </g>
          )}
          <g
            transform={`translate(${predicting ? 360 : (arrival + 360) / 2} ${predicting ? 228 : 170}) rotate(${(-Math.atan(value / 4) * 180) / Math.PI})`}
          >
            <path d="M0-43Q24-27 16 34L0 38 -16 34Q-24-27 0-43Z" fill="#fff9dc" stroke="#184961" strokeWidth="4" />
            <path d="M0-38Q12-27 12-16H-12Q-12-27 0-38ZM-12 21H12V31H-12Z" fill="#ff724e" />
            <rect x="-10" y="-12" width="20" height="26" rx="5" fill="#4886a8" />
            <path d="M-8-2H8" stroke="#cff2fa" strokeWidth="6" />
          </g>
          {!predicting && (
            <Label
              x={577}
              y={267}
              text={
                arrival === 360
                  ? '对准码头'
                  : (arrival > 360 ? '偏东 ' : '偏西 ') + Math.abs(crossing(value).east) + ' 千米'
              }
            />
          )}
        </g>
      ) : (
        <g>
          <path d="M72 164H648" stroke="#bde9ef" strokeWidth="2" strokeDasharray="5 6" />
          <path d="M72 164V251H648V164" stroke="#9cceda" strokeWidth="2" fill="none" />
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={`translate(${72 + i * 72} 252)`}>
              <path d="M0-9V7" stroke="#b3eee8" strokeWidth="3" />
              <text y="34" fontSize="22" fill="#fff" textAnchor="middle" fontWeight="600">
                {i * 2}
              </text>
            </g>
          ))}
          <path d="M432 128V253" stroke={gold} strokeWidth="3" strokeDasharray="6 5" />
          <g transform="translate(432 124)">
            <g className="geo-boat">
              <path d="M-53-16H53L33 4H-35Z" fill="#e95747" stroke="#552a3d" strokeWidth="3" />
              <path d="M-24-17V-39H14V-17Z" fill="#fffbdd" />
              <path d="M-20-30H9" stroke="#19597c" strokeWidth="7" strokeDasharray="7 4" />
              <path d="M23-16V-61" stroke="#293a52" strokeWidth="5" />
              <circle cx="23" cy="-56" r="15" fill={gold} opacity=".36" />
              <circle cx="23" cy="-56" r="7" fill={gold} />
            </g>
          </g>
          <Label x={556} y={104} text="灯船" />
          <Label x={104} y={114} text="起点" />
          <path d={`M72 164H${bottle}`} stroke={gold} strokeWidth="5" />
          <g transform={`translate(${bottle} 164) rotate(52)`}>
            <path
              d="M-6-18V-31H6V-18Q16-16 16-6V21Q16 28 8 28H-8Q-16 28-16 21V-6Q-16-16-6-18Z"
              fill="#65e9ce"
              stroke="#eaffed"
              strokeWidth="3"
            />
            <rect x="-10" y="-7" width="20" height="25" rx="3" fill="#fff4cf" />
            <rect x="-8" y="-36" width="16" height="9" rx="2" fill="#e99349" />
          </g>
          <Label x={360} y={320} text={'向东 ' + format(driftDistance(value)) + ' 千米'} />
        </g>
      )}
    </Diagram>
  );
}

function Upwelling({ value, predicting }: Props) {
  const up = value > 0;
  const strength = Math.abs(value);
  const rise = value * 48;
  const width = 3 + strength * 1.5;
  return (
    <Diagram title="近岸表层海水与下层海水的输送剖面" top="#88cfeb" bottom="#fff3cd">
      <Cloud x={245} y={63} s={0.75} />
      <circle cx="411" cy="51" r="34" fill="#ffe9a3" />
      <path d="M0 90H720V350H0Z" fill="#139aaf" />
      <path
        d={`M0 199C211 192 295 ${208 - rise * 0.7} 433 ${224 - rise * 0.88}Q483 ${227 - rise * 0.88} 545 ${245 - rise * 0.88}L608 350H0Z`}
        fill="#146692"
      />
      <path
        d={`M0 259Q215 261 334 ${255 - rise * 0.68}Q445 ${238 - rise * 0.69} 530 ${286 - rise * 0.69}L555 350H0Z`}
        fill="#123e68"
      />
      <WaterLines y={94} n={38} />
      <path d="M0 90H720" stroke="#d3fcff" strokeWidth="4" />
      <path d="M395 350 469 298 502 237 547 201 562 142 598 74 648 70 720 35V350Z" fill="#936147" />
      <path
        d="M395 350 469 298 502 237 547 201 562 142 598 74 622 90 590 177 613 246 532 275 476 350Z"
        fill="#c89867"
      />
      <path d="M598 74 639 56 693 40 720 35V65L609 88Z" fill="#669742" />
      <Pines x={637} y={65} scale={0.75} />
      {value !== 0 && (
        <g>
          <Flow d={up ? 'M488 120H105' : 'M105 120H488'} width={width} color="#fff0a9" />
          {!predicting && (
            <Flow
              d={up ? 'M135 276C369 276 473 233 484 148' : 'M484 148C473 233 369 276 135 276'}
              width={width}
              color="#a9f7ff"
            />
          )}
        </g>
      )}
      {Array.from({ length: 33 }, (_, i) => {
        const x = 68 + ((i * 73) % 375);
        const y = 314 - ((i * 23) % 65) - Math.max(0, rise) * Math.pow(x / 443, 2);
        return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#c0ed89" stroke="#437f67" strokeWidth="1" />;
      })}
      <Label x={114} y={42} text={value === 0 ? transport(value) : transport(value) + '输送'} />
      <Label x={122} y={169} text="表层海水" color="#146074" />
      <Label x={235} y={320} text="下层冷水 · 营养盐" color="#143854" />
      <Label x={627} y={123} text="陆地" color="#7b502f" />
      {!predicting && <Label x={536} y={304} color={deep} text={up ? '上升流' : value === 0 ? '无升降' : '下降流'} />}
    </Diagram>
  );
}

function Salinity({ value, predicting }: Props) {
  const { salinity, motion } = sample(value);
  const y = predicting ? 180 : salinity > ambient ? 241 : salinity < ambient ? 117 : 180;
  const top = 202 - value * 0.1;
  return (
    <Diagram title="向海水加入淡水，并在相同温度和压力下比较浮沉" top="#aedfeb" bottom="#f9e8c6">
      <path d="M0 279H720V350H0Z" fill="#a47755" />
      <rect x="0" y="278" width="720" height="10" fill="#d4a979" />
      <path d="M59 92V261Q59 279 77 279H253Q271 279 271 261V92" fill="#f2feff" opacity=".85" />
      <path
        d={`M62 ${top}Q108 ${top - 6} 166 ${top}T268 ${top}V259Q268 275 253 275H77Q62 275 62 259Z`}
        fill="#50c9dd"
      />
      <path d="M55 92H64V257Q64 274 79 274H251Q266 274 266 257V92H277" fill="none" stroke="#346079" strokeWidth="6" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M72 ${254 - i * 24}h${i % 2 ? 16 : 27}`} stroke="#2a7183" strokeWidth="3" />
      ))}
      {value > 0 && <path d="M163 58Q135 92 163 92T163 58Z" fill="#3196c6" />}
      <Label x={165} y={34} text={'淡水 +' + value + ' 克'} />
      <Label x={170} y={240} text={'共 ' + (1000 + value) + ' 克'} color="#126080" />
      <Label x={162} y={319} text={'样品 ' + format(salinity) + ' 克/千克'} />
      <Flow d="M292 183H355" color="#15708b" solid />
      <rect x="373" y="71" width="322" height="207" rx="15" fill="#157798" />
      <path d="M374 178Q455 147 560 172T694 149V268Q694 280 680 280H389Q374 280 374 269Z" fill="#15678d" />
      <path d="M374 71H694" stroke="#f4ffff" strokeWidth="8" />
      {Array.from({ length: 14 }, (_, i) => (
        <circle
          key={i}
          cx={398 + ((i * 71) % 272)}
          cy={94 + ((i * 41) % 168)}
          r={2 + (i % 4)}
          fill="none"
          stroke="#aaf3ff"
          strokeWidth="2"
          opacity=".48"
        />
      ))}
      <path d="M389 180H680" stroke="#a1f5ff" strokeWidth="2" strokeDasharray="6 7" />
      {!predicting && y !== 180 && <Flow d={y > 180 ? 'M532 144V204' : 'M532 216V154'} color={gold} />}
      <ellipse cx={532} cy={y} rx={63} ry={30} fill="#a0f3e8" stroke="white" strokeWidth="3" strokeDasharray="6 6" />
      <Label x={532} y={y} text={predicting ? '样品' : motion} color="#a0f3e8" ink={deep} />
      <Label x={532} y={35} text="同温 · 同压" color="#126080" />
      <Label x={532} y={319} text={'周围水 ' + ambient + ' 克/千克'} />
    </Diagram>
  );
}

export function OceanScene(props: Props) {
  if (props.slug === 'upwell') return <Upwelling {...props} />;
  if (props.slug === 'brine') return <Salinity {...props} />;
  return <Navigation {...props} />;
}
