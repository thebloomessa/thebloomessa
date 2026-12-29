import { portal } from "./config";

const angles = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);
export function Crystal({ scene }: { scene: string }) {
  return (
    <svg className="crystal" viewBox="0 0 200 240">
      <defs>
        <path id="tear" d="M100 10 C98 58 25 104 25 151 A75 75 0 0 0 175 151 C175 104 102 58 100 10Z" />
        <clipPath id="lens">
          <use href="#tear" />
        </clipPath>
        <radialGradient id="glass" cx=".49" cy=".66" r=".405">
          <stop stopColor="#155adb" stopOpacity=".06" />
          <stop offset=".6" stopColor="#001332" stopOpacity=".15" />
          <stop offset=".78" stopColor="#021129" stopOpacity=".65" />
          <stop offset=".89" stopColor="#1f93e8" stopOpacity=".7" />
          <stop offset=".97" stopColor="#d1f8ff" />
          <stop offset="1" stopColor="#071433" />
        </radialGradient>
        <linearGradient id="sheen" x2=".9" y2=".38">
          <stop stopColor="white" />
          <stop offset=".35" stopColor="#82caff" />
          <stop offset=".7" stopColor="#134395" />
          <stop offset="1" stopColor="#c8ebff" />
        </linearGradient>
      </defs>
      <g clipPath="url(#lens)">
        <rect width="200" height="240" fill="#08204b" />
        <image
          className="lens-sea"
          href={scene}
          width="255"
          height="152"
          x="-45"
          y="56"
          preserveAspectRatio="xMidYMid slice"
        />
        <path d="M112 83a17 17 0 1 0 12 26A15 15 0 0 1 112 83" fill="#fff7ce" />
        <g fill="#9bdcff" stroke="#eef8ff" strokeWidth=".45">
          {[-49, -26, 0, 26, 49].map((a) => (
            <path
              key={a}
              d="M99 185Q91 172 100 155Q109 172 99 185Z"
              transform={"rotate(" + a + " 100 185)"}
            />
          ))}
        </g>
        <use href="#tear" fill="url(#glass)" />
        {angles(14).map((a, i) => (
          <circle
            key={i}
            cx={65 + ((i * 41) % 76)}
            cy={96 + ((i * 67) % 92)}
            r={i % 3 === 0 ? 1.35 : 0.62}
            fill="#ffdfa0"
          />
        ))}
        <path
          fill="#d9f5ff"
          d="M30 145Q30 116 89 52Q48 107 30 145M124 69Q183 130 164 167Q167 117 124 69M51 197Q100 222 135 197Q98 229 51 197"
        />
        <ellipse cx="56" cy="108" rx="4" ry="15" transform="rotate(33 56 108)" fill="white" />
        <path
          d="M36 156 Q35 184 58 192 M146 173Q154 163 153 151"
          fill="none"
          stroke="white"
          strokeWidth="2.4"
        />
      </g>
      <use href="#tear" stroke="url(#sheen)" strokeWidth="1.65" fill="none" />
    </svg>
  );
}

export function Seal() {
  return (
    <svg
      viewBox="-240 -240 480 480"
      className="astrolabe"
      fill="none"
      stroke="url(#brightGold)"
      strokeWidth="1"
    >
      <defs>
        <linearGradient id="brightGold" x1="0" y1=".1" x2=".84" y2=".82">
          <stop stopColor="#a7763e" />
          <stop offset=".32" stopColor="#ffe6ab" />
          <stop offset=".51" stopColor="#c8954e" />
          <stop offset=".72" stopColor="#ffebbc" />
          <stop offset="1" stopColor="#c49457" />
        </linearGradient>
        <path id="pole" d="M0 -17 Q1 -2 11 0Q1 2 0 17Q-1 2 -11 0Q-1 -2 0 -17" fill="#ffe6af" stroke="none" />
        <g id="leafwork">
          <path d="M0 -147Q-34 -153 -45 -188Q-12 -187 0 -147Q12 -187 45 -188Q34 -153 0 -147Z M0 -148L-45 -188M0 -148L45 -188 M0 -145 Q-17 -180 0 -201 Q17 -180 0 -145" />
          <path d="M-19 -160Q-64 -166 -63 -147Q-60 -132 -47 -145 Q-54 -142 -54 -150 M19 -160Q64 -166 63 -147Q60 -132 47 -145Q54 -142 54 -150" />
        </g>
      </defs>
      {[117, 138, 202, 207, 222].map((r) => (
        <circle className="orbit" key={r} r={r} pathLength="1" strokeWidth={r === 207 ? 2 : 1.2} />
      ))}
      <g className="outer-work">
        {angles(144).map((a, i) => (
          <path
            key={a}
            transform={"rotate(" + a + ")"}
            d={"M0 -221v" + (i % 6 === 0 ? 13 : 5)}
            strokeWidth={i % 6 === 0 ? 2 : 0.8}
          />
        ))}
        {angles(12).map((a) => (
          <g key={a} transform={"rotate(" + a + ")"}>
            <use href="#leafwork" />
            <use href="#pole" y="-221" />
          </g>
        ))}
      </g>
      <g className="inner-work">
        {angles(24).map((a) => (
          <path
            key={a}
            transform={"rotate(" + a + ")"}
            d="M0 -137Q-20 -122 -35 -132 M0 -137Q-9 -114 -35 -132 M0 -114L-29 -110L-15 -100Z"
          />
        ))}
        {angles(12).map((a) => (
          <g className="phase" key={a} transform={"rotate(" + (a + 15) + ") translate(0 -179)"}>
            <circle r="15" stroke="#e6c286" />
            <path
              d={"M0 -13 A13 13 0 0 1 0 13 Q" + Math.round(25 * Math.cos((a * Math.PI) / 180)) + " 0 0 -13"}
              fill="#f4d89b"
              stroke="none"
            />
          </g>
        ))}
      </g>
      <g className="cradle">
        <path d="M-96 -28 A100 100 0 0 0 96 -28 Q64 104 -96 -28Z" fill="url(#brightGold)" />
        <use href="#pole" y="-84" />
        <circle r="3" cy="-98" fill="#fff3d5" />
      </g>
    </svg>
  );
}
const layers = [
  [-84, -63, -42, -21, 0, 21, 42, 63, 84],
  [-74, -49, -24, 0, 24, 49, 74],
  [-52, -25, 0, 25, 52],
];
export function Sapphire() {
  return (
    <svg className="sapphire" viewBox="-120 -140 240 177" fill="none">
      <defs>
        <linearGradient id="azure" x1="0" x2="1" y1=".63" y2=".3">
          <stop stopColor="#041743" />
          <stop offset=".3" stopColor="#145898" />
          <stop offset=".55" stopColor="#6bbaee" />
          <stop offset=".63" stopColor="#2e75ba" />
          <stop offset=".87" stopColor="#072d71" />
          <stop offset="1" stopColor="#9adfff" />
        </linearGradient>
        <linearGradient id="tip" x2="0" y2="1">
          <stop stopColor="#e6f9ff" stopOpacity=".94" />
          <stop offset=".32" stopColor="#478adc" stopOpacity=".15" />
          <stop offset=".78" stopColor="#071341" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffe3a5" stopOpacity=".95" />
        </linearGradient>
        <radialGradient id="bead" cx=".32" cy=".2">
          <stop stopColor="#fff" />
          <stop offset=".4" stopColor="#2388ca" />
          <stop offset=".76" stopColor="#012052" />
          <stop offset="1" stopColor="#b7e3ff" />
        </radialGradient>
        <g id="blade">
          <path
            id="petal-shape"
            d="M0 0 Q-38 -30 -17 -69 Q-5 -86 0 -114 C7 -90 48 -47 0 0"
            fill="url(#azure)"
          />
          <use href="#petal-shape" fill="url(#tip)" stroke="#a4d6fa" strokeWidth=".92" />
          {[-18, -12, -6, 0, 6, 12, 18].map((x) => (
            <path
              key={x}
              d={"M0 -2 Q" + x * 1.85 + " -39 " + x * 0.53 + " -75 T0 -112"}
              stroke="#d5eeff"
              opacity=".48"
              strokeWidth=".49"
            />
          ))}
          <path d="M0 -3Q12 -41 0 -112" stroke="#dff7ff" strokeWidth=".98" />
          <circle
            className="dew"
            cx="5"
            cy="-60"
            r="3.15"
            fill="url(#bead)"
            stroke="#bedfff"
            strokeWidth=".3"
          />
        </g>
      </defs>
      {layers.map((layer, j) => (
        <g key={j} transform={"scale(" + (1 - j * 0.21) + ")"}>
          {layer.map((a, i) => (
            <g key={i} className="corolla" data-angle={a} data-layer={j}>
              <use href="#blade" />
            </g>
          ))}
        </g>
      ))}
      <g className="stamens">
        {angles(25).map((a, i) => (
          <g key={a} transform={"rotate(" + (a * 0.44 - 76) + ")"}>
            <path d={"M0 0v-" + (10 + (i % 5) * 3)} stroke="#facb76" />
            <circle cy={-(10 + (i % 5) * 3)} r="1.86" fill="#fff2b6" />
          </g>
        ))}
      </g>
    </svg>
  );
}
export function Specks() {
  return (
    <div className="motes">
      {Array.from({ length: portal.stars }, (_, i) => (
        <i
          key={i}
          className={i >= portal.compactStars ? "extra" : ""}
          style={{ left: ((i * 37) % 99) + "%", top: ((i * 73) % 100) + "%" }}
        />
      ))}
    </div>
  );
}
