import styles from "./home.module.css";

export function Waveform() {
  return (
    <svg
      className={styles.behind}
      viewBox="0 0 560 144"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 67v10m9-14v18m9-30v42m9-37v32m9-50v68m9-47v26m9-38v50m9-54v58m9-82v106m9-65v24m9-32v40m9-60v80m9-68v56m9-90v124m9-80v36m9-56v76m9-60v44m9-52v60m9-72v84m9-92v100m9-62v24m9-32v40m9-58v76m9-68v60m9-91v122m9-80v38m9-64v90m9-55v20m9-36v52m9-66v80m9-56v32"
        id="wave"
        stroke="#3877a6"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <use href="#wave" transform="translate(560 0) scale(-1 1)" />
    </svg>
  );
}

export function Microphone() {
  return (
    <svg
      className={styles.art}
      viewBox="0 0 300 534"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="light" cx=".35" cy=".29" r=".75">
          <stop stopColor="#35e4ff" />
          <stop offset=".36" stopColor="#0d79da" />
          <stop offset=".73" stopColor="#072651" />
          <stop offset="1" stopColor="#08111f" />
        </radialGradient>
        <linearGradient id="metal">
          <stop stopColor="#6cceef" />
          <stop offset=".045" stopColor="#3d7ab0" />
          <stop offset=".19" stopColor="#0c2644" />
          <stop offset=".48" stopColor="#0a1121" />
          <stop offset=".84" stopColor="#0d1424" />
          <stop offset="1" stopColor="#356299" />
        </linearGradient>
        <linearGradient id="mesh">
          <stop stopColor="#b6ffff" />
          <stop offset=".1" stopColor="#4bcdf9" />
          <stop offset=".34" stopColor="#386397" />
          <stop offset=".65" stopColor="#1b2c47" />
          <stop offset=".92" stopColor="#152436" />
          <stop offset="1" stopColor="#50acff" />
        </linearGradient>
        <linearGradient id="fade" x2="0" y2="1">
          <stop stopColor="#091021" stopOpacity=".7" />
          <stop offset=".21" stopColor="#06102a" stopOpacity="0" />
          <stop offset=".48" stopColor="#030812" stopOpacity="0" />
          <stop offset=".8" stopColor="#060f23" stopOpacity=".96" />
        </linearGradient>
        <pattern id="grill" width="4" height="4" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L4 4M4 0L0 4"
            stroke="#010719"
            strokeWidth="1.45"
            opacity=".8"
          />
        </pattern>
        <pattern id="ribs" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M1 0v9" stroke="#96eaff" strokeWidth="1.2" opacity=".16" />
        </pattern>
      </defs>
      <path fill="url(#light)" d="M0 0h300v534H0z" />
      <path fill="url(#ribs)" d="M0 0h300v534H0z" />
      <g transform="translate(143 218) rotate(-23)">
        <path
          d="M-83 20v58q0 51 84 51t83-51V18"
          fill="none"
          stroke="#101c30"
          strokeWidth="16"
        />
        <path
          d="M-90 20v58q0 59 91 59t91-59V18"
          fill="none"
          stroke="#4a8dd8"
          strokeWidth="2"
        />
        <path d="M-12 128h24v27h-24zM-8 150h16v210H-8z" fill="#060d1b" />
        <rect
          x="-63"
          y="-141"
          width="126"
          height="240"
          rx="60"
          fill="url(#mesh)"
          stroke="#77bdff"
        />
        <rect
          x="-63"
          y="-141"
          width="126"
          height="240"
          rx="60"
          fill="url(#grill)"
        />
        <path d="M-61 -82q61 -13 122 0v5q-60 -12 -122 0z" fill="url(#metal)" />
        <rect
          x="-65"
          y="-16"
          width="130"
          height="119"
          rx="16"
          fill="url(#metal)"
        />
        <rect
          x="-67"
          y="-20"
          width="134"
          height="14"
          rx="5"
          fill="url(#metal)"
          stroke="#4781b1"
        />
        <path d="M-62 -15H62" stroke="#69ecff" strokeWidth="2" />
        <path d="M-61 87H60M-61 92H60" stroke="#000815" strokeWidth="2" />
        <circle cy="35" r="13" fill="#050b17" stroke="#3d5981" />
        <path
          d="M-7 32v6m4-10v14m4-11v8m4-10v12"
          stroke="#00d8ff"
          strokeWidth="2"
        />
        <circle cy="70" r="2" fill="#8affff" />
        <rect x="-94" y="13" width="30" height="31" rx="7" fill="url(#metal)" />
        <rect x="64" y="13" width="30" height="31" rx="7" fill="url(#metal)" />
      </g>
      <path fill="url(#fade)" d="M0 0h300v534H0z" />
    </svg>
  );
}
