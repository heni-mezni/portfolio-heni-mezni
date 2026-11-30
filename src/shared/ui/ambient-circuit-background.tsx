export function AmbientCircuitBackground() {
  return (
    <div className="ambient-circuit-background" aria-hidden="true">
      <svg className="ambient-circuit-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id="circuit-spectrum" x1="90" y1="850" x2="1510" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset=".52" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#F472B6" />
          </linearGradient>
          <radialGradient id="circuit-haze" cx="0" cy="0" r="1" gradientTransform="matrix(560 0 0 380 800 510)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22D3EE" stopOpacity=".18" />
            <stop offset=".55" stopColor="#8B5CF6" stopOpacity=".09" />
            <stop offset="1" stopColor="#070A18" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="800" cy="510" rx="560" ry="380" fill="url(#circuit-haze)" />

        <g className="circuit-far" stroke="url(#circuit-spectrum)" strokeWidth="1.2" opacity=".42" vectorEffect="non-scaling-stroke">
          <path d="M-80 180h270l78 78h180l88 88h160l82-82h200l84 84h230l96-96h300" />
          <path d="M-110 285h230l92 92h200l62 62h185l102-102h220l86 86h242l90-90h260" />
          <path d="M-100 735h210l98-98h202l76-76h185l92 92h202l96-96h228l82 82h290" />
          <path d="M-90 845h270l76-76h180l102-102h190l82 82h194l110-110h204l78 78h300" />
          <path d="M210 -60v188l80 80v128m1050-396v180l-96 96v145" />
          <path d="M370 1060V920l80-80V700m790 360V900l-76-76V685" />
        </g>

        <g className="circuit-traces" stroke="url(#circuit-spectrum)" strokeWidth="1.5" opacity=".68" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
          <path d="M-40 405h298l78 78h190l94 94h148l82-82h175l94 94h260l80-80h220" />
          <path d="M-50 570h210l96-96h190l98 98h164l90-90h195l96 96h202l80-80h280" />
          <path d="M510 -45v190l88 88v115m508-398v195l-83 83v135" />
          <path d="M660 1040V890l-86-86V680m556 370V890l83-83V652" />
          <path d="M920 1030V865l96-96h155l75-75h365" />
          <path d="M-20 660h145l74-74h146l84 84h130" />
        </g>

        <g className="circuit-pulses" fill="none" stroke="#C4F7FF" strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          <path className="circuit-pulse pulse-a" d="M-40 405h298l78 78h190l94 94h148l82-82h175l94 94h260l80-80h220" />
          <path className="circuit-pulse pulse-b" d="M-50 570h210l96-96h190l98 98h164l90-90h195l96 96h202l80-80h280" />
          <path className="circuit-pulse pulse-c" d="M510 -45v190l88 88v115m508-398v195l-83 83v135" />
          <path className="circuit-pulse pulse-d" d="M660 1040V890l-86-86V680m556 370V890l83-83V652" />
        </g>

        <g className="circuit-nodes" fill="#22D3EE">
          <circle className="circuit-led led-a" cx="336" cy="483" r="5" />
          <circle className="circuit-led led-b" cx="768" cy="577" r="4" />
          <circle className="circuit-led led-c" cx="1088" cy="573" r="5" />
          <circle className="circuit-led led-d" cx="1445" cy="509" r="4" />
          <circle className="circuit-led led-e" cx="510" cy="343" r="4" />
          <circle className="circuit-led led-f" cx="1216" cy="777" r="5" />
        </g>
        <g className="circuit-nodes" fill="#F472B6">
          <circle className="circuit-led led-c" cx="276" cy="376" r="3.5" />
          <circle className="circuit-led led-e" cx="1078" cy="647" r="3.5" />
          <circle className="circuit-led led-a" cx="1340" cy="270" r="4" />
        </g>

        <g className="chip-float chip-one" transform="translate(350 300)" stroke="#22D3EE" strokeWidth="1.4" opacity=".66" vectorEffect="non-scaling-stroke">
          <rect x="-38" y="-30" width="76" height="60" rx="7" fill="#10152C" fillOpacity=".42" />
          <rect x="-22" y="-14" width="44" height="28" rx="3" />
          <path d="M-24-39v9m16-9v9m16-9v9m16-9v9M-24 30v9m16-9v9m16-9v9m16-9v9M-48-20h10m-10 16h10m-10 16h10m28-36v8m12-8v8m-12 24v8m12-8v8" />
        </g>
        <g className="chip-float chip-two" transform="translate(1240 690)" stroke="#F472B6" strokeWidth="1.3" opacity=".58" vectorEffect="non-scaling-stroke">
          <rect x="-31" y="-24" width="62" height="48" rx="6" fill="#10152C" fillOpacity=".38" />
          <path d="M-18-8h36m-36 9h24m-24 9h30M-39-14h8m-8 12h8m-8 12h8m62-24h8m-8 12h8m-8 12h8" />
        </g>

        <g className="component-float" stroke="#22D3EE" strokeWidth="1.5" opacity=".55" vectorEffect="non-scaling-stroke">
          <path d="M692 250v27m18-27v27m-24-27h30m-30 27h30" />
          <path d="M885 736v29m18-29v29m-26-29h34m-34 29h34" />
          <path d="M1428 355h28m-28 18h28m-28-24v30m28-30v30" />
        </g>

        <g className="ambient-gear gear-one" transform="translate(1060 300)" stroke="#8B5CF6" strokeWidth="2" opacity=".4" vectorEffect="non-scaling-stroke">
          <circle r="42" /><circle r="17" />
          <path d="M0-57v15m0 84v15m57-57H42m-84 0h-15M40-40 29-29m-58 58-11 11m80 0L29 29m-58-58-11-11" />
          <path d="m-13-52 6 13m14 30 6 13m-57 3 13-6m30-14 13-6m-3 57 6-13m14-30 6-13m-57-3 13 6m30 14 13 6" />
        </g>
        <g className="ambient-gear gear-two" transform="translate(1150 350)" stroke="#F472B6" strokeWidth="1.7" opacity=".34" vectorEffect="non-scaling-stroke">
          <circle r="29" /><circle r="11" />
          <path d="M0-40v11m0 58v11m40-40H29m-58 0h-11m28-28 8 8m24 24 8 8m0-40-8 8m-24 24-8 8" />
        </g>

        <g className="robot-wireframe" stroke="url(#circuit-spectrum)" strokeWidth="1.35" opacity=".31" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
          <circle cx="1395" cy="635" r="30" /><circle cx="1395" cy="635" r="12" />
          <circle cx="1465" cy="510" r="22" /><circle cx="1465" cy="510" r="8" />
          <circle cx="1515" cy="390" r="17" /><circle cx="1515" cy="390" r="6" />
          <path d="m1412 610 39-82m23-37 29-79m-127 251-54 92m-5 20 26 0m62-318 30-30 36 18-1 31m-18-58 7-39 35 4 13 33" />
          <path d="m1372 616-37-21-27 14 7 31 40 17m100-147 27-17 20 14 0 27-29 18" />
          <path d="M1359 710h-86m230-289h70m-172 179-74-25" strokeDasharray="4 8" />
        </g>

        <g className="circuit-depth" stroke="url(#circuit-spectrum)" strokeWidth="1" opacity=".28" vectorEffect="non-scaling-stroke">
          <path d="M720 160h122l40 40v48m-66 554v-40l-44-44h-100m-340-330h93l25 25m498 59h98l26-26h121m-95-347v88l37 37v49" />
          <circle cx="882" cy="248" r="3" /><circle cx="672" cy="718" r="3" /><circle cx="1332" cy="441" r="3" />
        </g>
      </svg>
    </div>
  );
}
