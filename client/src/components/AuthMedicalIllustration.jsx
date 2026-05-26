import React from "react";

const AuthMedicalIllustration = () => {
  return (
    <svg
      className="auth-medical-illustration"
      viewBox="0 0 720 460"
      role="img"
      aria-label="Lok Sehat medical team illustration"
    >
      <defs>
        <linearGradient id="authTeamOval" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#61d7d0" />
          <stop offset="100%" stopColor="#0aa3a3" />
        </linearGradient>
        <linearGradient id="authDoctorCoat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e9f6f7" />
        </linearGradient>
        <filter id="authSoftShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="14"
            floodColor="#0d5c60"
            floodOpacity="0.18"
          />
        </filter>
      </defs>

      <rect width="720" height="460" rx="28" fill="#f7ffff" />
      <circle cx="96" cy="82" r="18" fill="#ffcf68" opacity="0.92" />
      <path
        d="M96 43v18M96 103v18M57 82h18M117 82h18M68 54l13 13M111 97l13 13M124 54l-13 13M81 97l-13 13"
        stroke="#ffcf68"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M90 169h42M111 148v42" stroke="#118f8b" strokeWidth="15" />
        <path d="M594 80h28M608 66v28" stroke="#118f8b" strokeWidth="10" />
        <path d="M560 138h20M570 128v20" stroke="#ffcf68" strokeWidth="8" />
      </g>
      <g fill="#ccefed">
        <circle cx="606" cy="212" r="8" />
        <circle cx="630" cy="212" r="5" />
        <circle cx="653" cy="212" r="8" />
        <circle cx="640" cy="236" r="6" />
        <circle cx="612" cy="238" r="4" />
      </g>

      <ellipse
        cx="348"
        cy="309"
        rx="270"
        ry="96"
        fill="url(#authTeamOval)"
        filter="url(#authSoftShadow)"
      />
      <ellipse cx="348" cy="312" rx="222" ry="64" fill="#089395" opacity="0.3" />

      <g transform="translate(84 110)">
        <path
          d="M90 45c42-9 68 14 68 56v126H34V97c0-31 21-48 56-52Z"
          fill="#8c2551"
        />
        <path
          d="M63 116c-18 5-30 21-32 45l-9 83h53l4-67 28 22 27-24 4 69h53l-11-86c-3-23-18-39-41-44l-76 2Z"
          fill="#20aeb2"
        />
        <path
          d="M77 112v29c0 15 13 27 30 27s30-12 30-27v-30l-60 1Z"
          fill="#f6b08f"
        />
        <path
          d="M76 78c-2 36 10 58 31 58s34-22 32-58c-1-26-14-39-32-39S78 52 76 78Z"
          fill="#ffc3a3"
        />
        <path
          d="M76 86c17 3 42 0 62-17-7-22-20-31-38-30-19 1-32 17-24 47Z"
          fill="#6d1d45"
        />
        <rect x="72" y="86" width="72" height="38" rx="15" fill="#f3fbfb" />
        <path d="M79 105h58" stroke="#9bdcda" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M88 145l19 18 19-18M107 163v95"
          stroke="#f3fbfb"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 166c-24 8-34 29-24 52 9 21 30 25 47 8"
          stroke="#ffc3a3"
          strokeWidth="18"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M177 165c25 12 35 30 27 51-8 20-27 26-46 11"
          stroke="#ffc3a3"
          strokeWidth="18"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="55" y="239" width="46" height="52" rx="15" fill="#0a7f87" />
        <rect x="113" y="239" width="46" height="52" rx="15" fill="#0a7f87" />
      </g>

      <g transform="translate(258 62)">
        <path
          d="M86 58c-27 4-44 27-43 60 1 42 23 70 58 70s58-28 59-70c1-42-27-65-74-60Z"
          fill="#ffc39f"
        />
        <path
          d="M42 98c33 2 64-8 89-31 20 8 30 24 29 53 13-40-4-75-40-86-45-14-86 13-78 64Z"
          fill="#23364b"
        />
        <path
          d="M69 135c13 11 42 11 56 0"
          stroke="#b86c58"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M57 177c-42 13-65 47-70 99l-9 98h238l-8-99c-5-52-29-86-72-99H57Z"
          fill="#1fb8bd"
        />
        <path
          d="M55 178l43 72 40-72c29 10 49 29 58 58l-27 138H23L-1 237c9-29 27-49 56-59Z"
          fill="url(#authDoctorCoat)"
        />
        <path
          d="M56 178l42 72 40-72M98 250v124"
          stroke="#d4edf1"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M62 180v62c0 27 22 49 49 49h0c27 0 49-22 49-49v-16"
          stroke="#22364b"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="165" cy="222" r="13" fill="#22364b" />
        <circle cx="165" cy="222" r="6" fill="#f7ffff" />
        <path
          d="M23 239c-28 23-37 59-22 88 11 22 34 31 57 24"
          stroke="#ffc39f"
          strokeWidth="21"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M190 239c29 22 39 58 24 88-11 22-34 31-57 24"
          stroke="#ffc39f"
          strokeWidth="21"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="38" y="351" width="58" height="63" rx="18" fill="#0a7f87" />
        <rect x="120" y="351" width="58" height="63" rx="18" fill="#0a7f87" />
      </g>

      <g transform="translate(496 116)">
        <path
          d="M69 48c-34 3-52 28-50 66 2 37 24 61 56 59 32-2 51-29 49-67-2-38-23-61-55-58Z"
          fill="#f0bb91"
        />
        <path
          d="M16 99c23-11 39-29 47-54 35 5 57 25 64 61 9-28 0-63-30-78-46-23-95 7-81 71Z"
          fill="#f0e8da"
        />
        <circle cx="50" cy="110" r="16" fill="none" stroke="#82614f" strokeWidth="5" />
        <circle cx="96" cy="110" r="16" fill="none" stroke="#82614f" strokeWidth="5" />
        <path d="M66 110h14" stroke="#82614f" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M54 145c11 9 31 8 42-2"
          stroke="#a36853"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M29 173c-38 14-59 45-63 93l-5 67H168l-7-70c-5-49-28-78-66-91l-66 1Z"
          fill="#1d9e9c"
        />
        <path d="M31 173l40 42 27-42" fill="#f5e7d4" />
        <rect x="70" y="170" width="78" height="108" rx="9" fill="#24435a" />
        <rect x="79" y="181" width="60" height="84" rx="5" fill="#f3fbfb" />
        <path
          d="M96 214h26M96 231h32M96 248h20"
          stroke="#8fcfcc"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M-18 249c-25 7-40 28-36 54 3 22 22 36 45 34"
          stroke="#f0bb91"
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M143 249c27 5 43 26 40 52-2 22-20 37-43 36"
          stroke="#f0bb91"
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="6" y="327" width="50" height="48" rx="16" fill="#0a7f87" />
        <rect x="94" y="327" width="50" height="48" rx="16" fill="#0a7f87" />
      </g>
    </svg>
  );
};

export default AuthMedicalIllustration;
