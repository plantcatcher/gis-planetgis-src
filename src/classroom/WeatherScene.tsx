import type { WeatherSlug } from './catalog';
import { Cloud, Diagram, type FieldProps, Flow, Label, Pines, WaterLines } from './Diagram';
import { cloudBase, condensation, fogDew, fogTemp, frontAt, mountainAir, peak, seaTemp } from './fieldModel';
import { format } from './model';

type Props = FieldProps<WeatherSlug>;
const warm = '#be4b28';
const cold = '#12659a';

function Harbor({ slug, value }: Props) {
  const fog = slug === 'fog';
  const t = fog ? fogTemp(value) : value;
  const direction = Math.sign(t - seaTemp);
  const mist = fog ? Math.max(0, (fogDew - t + 1) / 4) : 0;
  const night = fog || direction < 0;
  return (
    <Diagram
      title={fog ? '港湾近地面冷却与雾滴凝结' : '灯塔风向袋和海陆之间的热力环流'}
      top={night ? '#323862' : '#6cbcef'}
      bottom={night ? '#fbc79e' : '#fff2c8'}
    >
      {night ? (
        <g>
          <path d="M117 68a32 32 0 1 0 28 43 32 32 0 0 1-28-43" fill="#fff7d4" />
          {Array.from({ length: 28 }, (_, i) => (
            <circle key={i} cx={(i * 117) % 710} cy={12 + ((i * 31) % 100)} r={1 + (i % 3) * 0.5} fill="#fffbd8" />
          ))}
        </g>
      ) : (
        <g>
          <circle cx="118" cy="93" r="53" fill="#fff8bc" opacity=".3" />
          <circle cx="118" cy="93" r="35" fill="#ffed9e" />
        </g>
      )}
      <g opacity=".55">
        <Cloud x={634} y={112} s={0.7} />
        <Cloud x={38} y={142} s={0.44} />
      </g>
      <path
        d="M0 230 96 202 120 208 220 173 284 204 361 172 451 201 586 171 627 175 720 136V298H0Z"
        fill={night ? '#5c6684' : '#83afa8'}
      />
      <path
        d="M0 224 67 216 137 233 212 218 266 225 386 195 486 223 603 191 661 198 720 172V264H0Z"
        fill={night ? '#405270' : '#54897d'}
      />
      <path d="M0 236H720V350H0Z" fill={night ? '#245173' : '#1387a4'} />
      <path d="M0 236H720V257Q500 259 230 277L0 262Z" fill="#82e6e4" opacity=".39" />
      <WaterLines y={240} n={67} />
      <g className="geo-boat">
        <path d="M186 199V274H147Z" fill="#fff1ce" />
        <path d="M191 215V274H220Z" fill="#ed9564" />
        <path d="M137 277H225L212 289H155Z" fill="#173653" />
      </g>
      <path d="M253 350 313 303 368 281 395 240 505 228 587 217 720 215V350Z" fill="#654e51" />
      <path d="M254 350 313 303 368 281 395 240 451 234 424 271 383 291 346 350Z" fill="#957469" />
      <path
        d="M350 293 365 271 382 267 393 237 513 221 720 209V264Q510 239 350 293Z"
        fill={night ? '#365c54' : '#65985d'}
      />
      <path d="M393 237 513 221 720 209V222L506 233Z" fill="#b9c976" />
      <Pines x={644} y={219} scale={1.04} />
      <g transform="translate(478 229)">
        <path d="M-28 0 -14-103H14L28 0Z" fill="#f9f1d9" />
        <path d="M-18-78H18L21-57H-21ZM-24-37H24L27-14H-27Z" fill="#e25447" />
        <path d="M0-103H14L28 0H0" fill="#372c4f" opacity=".2" />
        <path d="M-24-103H24M0-103V-147" stroke="#23384e" strokeWidth="6" />
        <path d="M-15-107V-128H15V-107Z" fill="#ffef97" stroke="#23384e" strokeWidth="4" />
        <path d="M-23-128 0-143 23-128Z" fill="#bb4542" />
        <path d="M-6 0V-17Q0-25 6-17V0Z" fill="#193955" />
        {night && <path d="M-9-121 -447-147V-66L-9-111Z" fill="#fff3b1" opacity=".25" />}
      </g>
      {!fog && (
        <g>
          <path d="M590 224V127" stroke="#293b47" strokeWidth="5" />
          <g transform={`translate(590 136) ${direction === 0 ? 'rotate(90)' : `scale(${direction} 1)`}`}>
            <path d="M0 0 15-13 73-6V6L15 13Z" fill="#fff" />
            <path d="M15-13 28-11V11L15 13ZM40-10 52-9V9L40 10ZM64-7 73-6V6L64 7Z" fill="#f25432" />
          </g>
          {direction !== 0 && (
            <g>
              <Flow
                d={direction > 0 ? 'M119 175H305Q383 175 383 106' : 'M383 106Q383 175 305 175H119'}
                color={direction > 0 ? cold : '#c5e9ff'}
                width={6}
              />
              <Flow
                d={
                  direction > 0
                    ? 'M383 87Q383 39 320 39H191Q118 39 118 54'
                    : 'M126 54Q168 39 205 39H318Q383 39 383 87'
                }
                color={direction > 0 ? warm : '#ffcd83'}
                width={5}
              />
            </g>
          )}
          <Label x={295} y={104} text={direction === 0 ? '同温' : direction > 0 ? '海风' : '陆风'} />
        </g>
      )}
      {fog && (
        <g opacity={mist}>
          <path d="M0 200Q312 124 720 172V350H0Z" fill="#eaf3f9" opacity=".6" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M-12 ${218 + i * 31 - mist * 80}q126 -37 314 -2t437 -5`}
              fill="none"
              stroke="#f4fcff"
              opacity=".75"
              strokeWidth="42"
              className="geo-ripples"
            />
          ))}
        </g>
      )}
      {fog ? (
        <>
          <Label x={286} y={54} text={mist ? '空气已饱和' : '初始露点 18 °C'} />
          <Label x={163} y={319} color={cold} text={'当前露点 ' + Math.min(t, fogDew) + ' °C'} />
        </>
      ) : (
        <Label x={150} y={319} text={'海侧 ' + seaTemp + ' °C'} />
      )}
      <Label x={550} y={319} text={(fog ? '岸边 ' : '陆侧 ') + t + ' °C'} color={t > seaTemp ? warm : '#163955'} />
    </Diagram>
  );
}

// 在同一把高度尺上演示凝结高度、山脊和气块的变化。
const level = (m: number) => 282 - 0.069 * m;
function Mountain({ slug, value, predicting }: Props) {
  const cloud = slug === 'cloud';
  const tracking = slug === 'foehn';
  const base = cloud ? cloudBase(value) : condensation;
  const h = tracking ? peak : cloud ? 0 : value;
  const top = level(h);
  const bottom = level(base);
  const x = cloud ? 355 : 100 + (260 * base) / h;
  const parcel = mountainAir(tracking ? value : 0);
  const px = 100 + (value * 520) / 60;
  const py = level(parcel.altitude);
  const over = h > base;
  const drops = Math.max(3, Math.floor((360 - x) / 14));
  return (
    <Diagram
      title={cloud ? '抬升凝结高度随初始露点改变' : '迎风坡空气上升、凝结和背风坡下沉剖面'}
      top="#56afdc"
      bottom="#f4f5cf"
    >
      <circle cx="626" cy="81" r="54" fill="#fffcd0" opacity=".36" />
      <circle cx="626" cy="81" r="35" fill="#ffea95" />
      <Cloud x={70} y={100} s={0.5} />
      <Cloud x={522} y={108} s={0.42} />
      <path d="M0 215 48 182 132 249 206 200 299 243 367 194 427 219 542 164 641 240 720 192V300H0" fill="#83b6b5" />
      <path d="M0 275 43 252 96 257 177 219 260 267 395 239 523 251 610 225 720 247V295H0" fill="#4c897e" />
      <path d="M0 282H720V350H0Z" fill="#62524c" />
      <path d="M0 282H720V311Q330 340 0 298Z" fill="#937059" />
      <path d="M0 282H720" stroke="#a4b663" strokeWidth="9" />
      <path d="M0 280H88L147 350H0Z" fill="#137ea2" />
      <Pines x={639} y={281} scale={0.9} />
      {cloud ? (
        <g>
          <Pines x={153} y={280} scale={0.69} />
          <Pines x={492} y={280} scale={0.85} />
          {[0, 500, 1000, 1500, 2000, 2500].map((m) => (
            <g key={m}>
              <path d={`M141 ${level(m)}H579`} stroke="#d7f3ff" opacity=".7" strokeDasharray="6 8" strokeWidth="2" />
              <text
                x="130"
                y={level(m) + 7}
                fontSize="21"
                textAnchor="end"
                fontWeight="650"
                stroke="#f0fbff"
                strokeWidth="4"
                paintOrder="stroke"
                fill="#1d4c69"
              >
                {m} m
              </text>
            </g>
          ))}
          {base > 0 && <Flow d={`M355 282V${bottom + 2}`} color="#fa7134" width={6} />}
          <path d={`M139 ${bottom}H669`} stroke={cold} strokeWidth="3" />
          <Cloud x={366} y={bottom} s={1.22} />
          <Cloud x={260} y={bottom} s={0.8} />
          <Label x={578} y={bottom - 22} text={'云底 ' + base + ' 米'} />
          <Label x={229} y={36} text="气温 20 °C" />
          <Label x={477} y={36} color={cold} text={'露点 ' + value + ' °C'} />
          <Label x={359} y={320} text={'温差 ' + (20 - value) + ' °C'} />
        </g>
      ) : (
        <g>
          <g transform={`translate(360 282) scale(1 ${h / peak})`}>
            <path d="M-260 0 0-207 260 0Z" fill="#30685d" />
            <path d="M-260 0 0-207 -66-70 -173 0Z" fill="#54986d" />
            <path d="M-164 0 -51-106 -78-18 0 0Z" fill="#427762" />
            <path d="M0-207 260 0H-11L46-70Z" fill="#a46c49" />
            <path d="M0-207 147-40 170 0H260Z" fill="#dca565" />
            <path d="M23-107 46-70 -11 0H-94Z" fill="#8a6651" />
            {h >= 2500 && <path d="M-88-137 0-207 80-143 37-159 34-130 3-163 -29-139 -23-161Z" fill="#fbfdff" />}
          </g>
          <path d={`M4 ${bottom}H${Math.min(x, 360)}`} stroke="#16638b" strokeWidth="3" strokeDasharray="8 6" />
          {over && (
            <g>
              {Array.from({ length: drops }, (_, i) => {
                const rx = x + ((360 - x) * (i + 0.5)) / drops;
                const ry = level((h * (rx - 100)) / 260);
                return (
                  <path
                    key={i}
                    className="geo-rain"
                    d={`M${rx - 8} ${ry - 35}l-5 12`}
                    stroke="#2381b6"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                );
              })}
              <Cloud x={313} y={top - 9} s={0.65} fill="#f4f9ff" />
              {h >= 1750 && <Cloud x={266} y={(top + bottom) / 2 - 30} s={0.78} />}
              {h >= 2250 && <Cloud x={214} y={bottom - 51} s={0.68} />}
            </g>
          )}
          {h === base && <Cloud x={360} y={top} s={0.6} />}
          <Flow d={`M92 274L353 ${top - 3}`} color="#c5faff" />
          <Flow d={`M369 ${top - 3}L630 275`} color="#ffda7f" />
          <Label x={102} y={bottom - 26} color={cold} text="云底 1000 米" />
          <Label x={178} y={319} text="迎风坡" color="#155b52" />
          <Label x={549} y={319} text="背风坡" color="#884729" />
          {tracking ? (
            <g>
              <path
                d={`M100 282${value > 30 ? 'L360 75' : ''} L${px} ${py}`}
                fill="none"
                stroke="#fff9bb"
                strokeWidth="4"
              />
              <circle cx={px} cy={py} r="20" fill="#fff" opacity=".5" />
              <circle
                cx={px}
                cy={py}
                r="12"
                fill={parcel.temperature >= 20 ? warm : cold}
                stroke="#fff"
                strokeWidth="4"
              />
              <Label x={360} y={34} text={parcel.altitude + ' 米  ·  ' + format(parcel.temperature) + ' °C'} />
            </g>
          ) : (
            <Label x={360} y={34} text={'山顶 ' + h + ' 米'} />
          )}
          {!tracking && !predicting && over && <Label x={569} y={148} text="下沉增温" color={warm} />}
        </g>
      )}
    </Diagram>
  );
}

function ColdFront({ value }: Props) {
  const x = 360 + value * 2.4;
  const station = frontAt(value);
  return (
    <Diagram title="冷锋由西向东经过固定气象站" top="#ffa976" bottom="#ffedbe">
      <circle cx="657" cy="75" r="36" fill="#ffea9f" />
      <path d={`M0 0H${x - 210} Q${x - 130} 187 ${x} 265H0Z`} fill="#77bcda" stroke="#166598" strokeWidth="4" />
      <g transform={`translate(${x} 0)`}>
        <Flow d="M-110 212H-68" color="#0c558f" width={6} />
        <Cloud x={-77} y={113} s={1.2} />
        <Cloud x={-24} y={139} s={0.85} />
        <Flow d="M82 204Q22 185 -14 130" color={warm} width={5} />
      </g>
      <path d="M0 241 105 218 263 249 392 235 507 250 645 227 720 230V287H0Z" fill="#477f69" opacity=".63" />
      <path d="M0 265H720V350H0Z" fill="#537853" />
      <Pines x={30} y={274} scale={0.8} />
      <Pines x={630} y={275} scale={0.81} />
      <rect x={x - 48} y="273" width="96" height="77" fill="#aed6f3" opacity=".38" />
      <path d={`M${x} 252V350`} stroke="#134d99" strokeWidth="5" strokeDasharray="8 6" />
      <path d={`M${x} 263l17 -10v20Z`} fill="#134d99" />
      <g transform="translate(360 265)">
        <path d="M-13 0V-26M13 0V-26M0-23V-87" stroke="#193b50" strokeWidth="5" />
        <path d="M-22-19V-48H22V-19Z" fill="#fcf5de" />
        <path d="M-30-48 0-63 30-48Z" fill="#c84c33" />
        <path d="M-14-39H14M-14-30H14M-16-81H16" stroke="#144561" strokeWidth="4" />
        <circle cy="-81" cx="-16" r="6" fill="#124563" />
        <circle cy="-81" cx="16" r="6" fill="#124563" />
      </g>
      <Label x={97} y={36} color={cold} text="西 · 冷气团" />
      <Label x={622} y={36} color={warm} text="东 · 暖气团" />
      <Label x={360} y={312} text={'气象站 ' + format(station.temperature) + ' °C'} />
      <Label x={Math.abs(x - 360) < 60 ? x + 78 : x} y={231} color={cold} text="冷锋" />
    </Diagram>
  );
}

export function WeatherScene(props: Props) {
  if (props.slug === 'breeze' || props.slug === 'fog') return <Harbor {...props} />;
  if (props.slug === 'front') return <ColdFront {...props} />;
  return <Mountain {...props} />;
}
