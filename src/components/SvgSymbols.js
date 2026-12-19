import React from 'react';
import './HomeAbout.css';

function SvgSymbols() {
  return (
    <svg className="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x2=".8" y2="1">
          <stop stopColor="#fff6a1" />
          <stop offset=".44" stopColor="#ffc52d" />
          <stop offset="1" stopColor="#ef871b" />
        </linearGradient>
        <linearGradient id="red" x2=".7" y2="1">
          <stop stopColor="#ff7770" />
          <stop offset=".5" stopColor="#f43b30" />
          <stop offset="1" stopColor="#a91420" />
        </linearGradient>
        <linearGradient id="green" x2=".7" y2="1">
          <stop stopColor="#c4ff80" />
          <stop offset=".4" stopColor="#44cc57" />
          <stop offset="1" stopColor="#087d44" />
        </linearGradient>
        <linearGradient id="blue" x2=".7" y2="1">
          <stop stopColor="#8ac7ff" />
          <stop offset=".5" stopColor="#4285f4" />
          <stop offset="1" stopColor="#1849a9" />
        </linearGradient>

        <symbol id="star" viewBox="0 0 160 160">
          <path
            d="M80 9 99 55 149 60 111 93 121 144 80 119 37 144 48 93 10 60 61 55Z"
            fill="#a75b13"
            stroke="#6f3810"
            strokeWidth="6"
            strokeLinejoin="round"
            transform="translate(0 5)"
          />
          <path
            d="M80 5 99 51 149 56 111 89 121 140 80 115 37 140 48 89 10 56 61 51Z"
            fill="url(#gold)"
            stroke="#ffe88b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M63 65v19m34-19v19" stroke="#3b2b23" strokeWidth="9" strokeLinecap="round" />
          <path
            d="m80 18-15 37-38 6"
            fill="none"
            stroke="#fffad3"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </symbol>

        <symbol id="mushroom" viewBox="0 0 160 160">
          <path
            d="M46 83h68v36q0 26-34 26t-34-26Z"
            fill="#ffe3b7"
            stroke="#754735"
            strokeWidth="4"
          />
          <path
            d="M10 82Q10 14 80 12q70 2 70 70 0 16-22 20H32Q10 98 10 82Z"
            fill="url(#red)"
            stroke="#992326"
            strokeWidth="4"
          />
          <ellipse cx="80" cy="53" rx="31" ry="30" fill="#fff5d9" />
          <path d="M19 46q25-13 27 15T15 86m126-40q-25-13-27 15t31 25" fill="#fff5d9" />
          <path d="M64 114v14m32-14v14" stroke="#3e302b" strokeWidth="7" strokeLinecap="round" />
          <path
            d="M45 23q-17 7-23 23"
            stroke="#ffada1"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </symbol>

        <symbol id="block" viewBox="0 0 160 160">
          <path
            d="m16 32 33-20h97v98l-28 35H16Z"
            fill="#9b4c18"
            stroke="#4a3016"
            strokeWidth="4"
          />
          <path d="m16 32 33-20h97l-28 20Z" fill="#ffe994" />
          <path d="m118 32 28-20v98l-28 35Z" fill="#cf7415" />
          <rect
            x="16"
            y="32"
            width="102"
            height="113"
            rx="8"
            fill="url(#gold)"
            stroke="#8a4a12"
            strokeWidth="4"
          />
          <rect
            x="24"
            y="40"
            width="86"
            height="97"
            rx="4"
            fill="none"
            stroke="#fff3ac"
            strokeWidth="3"
          />
          <path
            d="M48 69q0-18 19-18 18 0 18 15 0 10-10 15l-8 6v8m0 14v3"
            stroke="#7d411a"
            strokeWidth="12"
            strokeLinecap="square"
            fill="none"
          />
          <path
            d="M46 65q0-18 19-18 18 0 18 15 0 10-10 15l-8 6v8m0 14v3"
            stroke="#fff8dc"
            strokeWidth="9"
            fill="none"
          />
        </symbol>

        <symbol id="shell" viewBox="0 0 160 160">
          <ellipse cx="80" cy="118" rx="67" ry="26" fill="#69452b" />
          <path
            d="M15 113Q20 28 80 25q61 3 65 88Z"
            fill="url(#green)"
            stroke="#126238"
            strokeWidth="4"
          />
          <path
            d="m80 30 28 38-28 39-30-39Z M50 68 22 75m86-7 31 7m-59 32v11"
            fill="none"
            stroke="#176d3a"
            strokeWidth="5"
          />
          <path
            d="M40 60q14-22 34-23"
            fill="none"
            stroke="#b8ffaf"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <ellipse cx="80" cy="120" rx="67" ry="15" fill="#fff2cd" stroke="#9e753b" strokeWidth="3" />
          <ellipse cx="80" cy="123" rx="36" ry="8" fill="#7f502d" />
        </symbol>

        <symbol id="coin" viewBox="0 0 160 160">
          <ellipse cx="90" cy="81" rx="48" ry="66" fill="#a85817" />
          <ellipse cx="75" cy="80" rx="48" ry="66" fill="url(#gold)" stroke="#ffeb9b" strokeWidth="4" />
          <ellipse cx="75" cy="80" rx="36" ry="53" fill="none" stroke="#d98d23" strokeWidth="4" />
          <rect x="67" y="50" width="16" height="60" rx="5" fill="#ad6319" />
          <path
            d="M48 45q7-17 19-19"
            stroke="#fff8cc"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </symbol>

        <symbol id="pipe" viewBox="0 0 160 160">
          <rect
            x="36"
            y="51"
            width="88"
            height="98"
            rx="4"
            fill="url(#green)"
            stroke="#0a542f"
            strokeWidth="4"
          />
          <path d="M50 65v76m59-76v76" stroke="#baffad" strokeWidth="7" opacity=".5" />
          <rect
            x="19"
            y="23"
            width="122"
            height="42"
            rx="5"
            fill="url(#green)"
            stroke="#0a542f"
            strokeWidth="4"
          />
          <path d="M29 32h102" stroke="#baffad" strokeWidth="5" />
          <ellipse cx="80" cy="22" rx="60" ry="14" fill="#083d2a" stroke="#75df7e" strokeWidth="5" />
        </symbol>

        <symbol id="flower" viewBox="0 0 160 160">
          <path d="M80 76v63" stroke="#289a45" strokeWidth="13" strokeLinecap="round" />
          <path
            d="M78 130Q29 134 29 99q37-5 49 31m4-1q49 5 49-30-37-5-49 30"
            fill="url(#green)"
            stroke="#177a3c"
            strokeWidth="3"
          />
          <ellipse cx="80" cy="55" rx="61" ry="46" fill="url(#red)" stroke="#ae3325" strokeWidth="4" />
          <ellipse cx="80" cy="55" rx="42" ry="32" fill="url(#gold)" />
          <ellipse cx="80" cy="55" rx="25" ry="24" fill="#fff9dc" />
          <path d="M72 47v16m16-16v16" stroke="#402c26" strokeWidth="5" strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}

export default SvgSymbols;

