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
