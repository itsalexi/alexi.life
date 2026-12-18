import { Cutout, souvenirs } from "./Cutouts";

// Self-contained artwork doubles as the export. The dashed guides and the
// navigation targets only belong to the interactive preview.
export const ids = Object.keys(souvenirs);
export const slots = ids.map((id, i) => ({
  id,
  x: 100 + (i % 4) * 168,
  y: 208 + Math.floor(i / 4) * 134,
  r: [-12, 7, 4, -7, 7, -9, 7, -11][i],
}));

function Jeep() {
  return (
    <g
      transform="translate(630 345) scale(.83)"
      stroke="#192249"
      strokeWidth="4"
      strokeLinejoin="round"
    >
      <path fill="#fd6440" d="M2 87V44L12 30H55L68 7H220V85Z" />
      <path
        d="M58 40L69 9H93V40ZM103 16H138V40H103ZM146 16H176V40H146ZM184 16H215V40H184Z"
        fill="#fff3c1"
      />
      <path fill="#67eff3" d="M6 52H92L102 44H220V65H7Z" />
      <path fill="#ffcc32" d="M57 9L69 3H226V11H57ZM4 63H17V76H4Z" />
      <path fill="#ffd348" d="M97 48H193V69H97Z" />
      <path stroke="#16214b" d="M6 45H28M7 52H28M9 58H28M9 65H28" />
      <path d="M84 79H148M197 81H227" stroke="#ffe67d" strokeWidth="8" />
      <text
        x="145"
        y="63"
        fontSize="13"
        fontFamily="Arial,sans-serif"
        letterSpacing="2"
        stroke="none"
        textAnchor="middle"
        fill="#192249"
        fontWeight="900"
      >
        MANILA
      </text>
      <circle cx="56" cy="81" r="22" fill="#1b2244" />
      <circle cx="173" cy="81" r="22" fill="#1b2244" />
      <g className="sou-wheels" fill="#ffd348">
        <circle cx="56" cy="81" r="12" />
        <circle cx="173" cy="81" r="12" />
      </g>
      <path d="M86 40V85M99 72H134M200 47H218" fill="none" />
    </g>
  );
}

export default function Postcard({ found, card }) {
  return (
    <svg
      ref={card}
      viewBox="0 0 900 550"
      width="900"
      height="550"
      aria-hidden="true"
    >
      <rect width="900" height="550" fill="#fff8df" />
      <rect
        x="10"
        y="10"
        width="880"
        height="530"
        stroke="#fb6646"
        strokeWidth="10"
        strokeDasharray="22 50"
        fill="none"
      />
      <rect
        x="10"
        y="10"
        width="880"
        height="530"
        stroke="#3764cb"
        strokeWidth="10"
        strokeDasharray="22 50"
        strokeDashoffset="-36"
        fill="none"
      />
      <g
        fill="#3058b4"
        fontFamily="Courier New,monospace"
        fontWeight="bold"
        letterSpacing="2"
      >
        <text x="48" y="64" fontSize="21">
          A LITTLE
        </text>
        <text x="48" y="90" fontSize="21">
          SOMETHING FROM
        </text>
        <text x="852" y="62" textAnchor="end" fontSize="16">
          ALEXI.LIFE
        </text>
        <text x="852" y="85" textAnchor="end" fontSize="16">
          MANILA, PH
        </text>
      </g>
      <g
        transform="translate(287 28) scale(1.02 .81) rotate(-4 160 60)"
        stroke="#234cb8"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M6 99L28 14Q39 -2 43 88L92 11L72 101M135 58C127 26 83 79 99 94Q114 108 135 57Q120 130 155 75M163 47L152 99Q203 20 194 64Q176 127 216 74M222 49Q195 132 244 77M251 69Q292 17 279 12Q265 3 247 69Q232 131 285 72M325 53Q318 35 295 59Q265 98 291 96Q300 98 327 50Q309 123 348 80" />
        <path d="M230 21l-1 3M369 66l15-46m-22 76v-1" stroke="#ff544f" />
        <path d="M116 119Q205 104 324 114" strokeWidth="5" stroke="#ff694a" />
      </g>
      <circle cx="767" cy="241" r="83" fill="#ffc734" />
      <path
        d="M32 414L75 413V398H99V420H194V413H232V401L260 412H335V392H361V417H444V410H473L521 403H570V392H624V363H644V342H653V313H666V278H692V332H705V317H720V257H731V229H744V262H752V302H775V317H796V266H807V253H827V297H839V310H868V474H32Z"
        fill="#85c7ef"
      />
      <path
        fill="#4886db"
        d="M32 427Q165 410 260 431T490 422L636 404V346H649V325H667V373H692V341H720V321H740V304H750V321H764V349H774V317H787V335H795V360H835V330H868V518H32Z"
      />
      <path
        d="M32 473Q174 437 304 466T562 462T868 451V518H32Z"
        fill="#2051ac"
      />
      <g stroke="#fff5cf" strokeWidth="4" fill="none">
        <path d="M697 351H712M697 360H712M732 337H757M732 346H757M646 361H659M794 472h51m-416 23h71m62-22h86m-325-7h47M95 494h137" />
      </g>
      <path
        d="M680 185q13-3 22 5 5-13 16-15m69-45q15-5 27 4 4-14 21-19m-123 24q7-5 14 2 3-7 12-12"
        stroke="#345299"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <g className="sou-jeep">
        <Jeep />
      </g>
      {slots.map(({ id, x, y, r }) => (
        <g
          key={id}
          transform={`translate(${x - 63} ${y - 63}) rotate(${r} 63 63) scale(1.26)`}
        >
          {found.includes(id) ? (
            <Cutout id={id} />
          ) : (
            <path
              data-hole=""
              d={souvenirs[id].silhouette}
              fill="#f1e6c8"
              fillOpacity=".6"
              stroke="#9f8964"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export async function saveCard(svg) {
  const copy = svg.cloneNode(true);
  for (const guide of copy.querySelectorAll("[data-hole]")) guide.remove();
  const canvas = document.createElement("canvas");
  canvas.width = 1800;
  canvas.height = 1100;
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await img.decode();
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  const a = document.createElement("a");
  a.download = "a-postcard-from-alexi.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}
