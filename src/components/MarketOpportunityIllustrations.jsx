import React from 'react';

function RadiologistWorkstationIllustration() {
  return (
    <svg
      viewBox="0 0 260 148"
      className="w-full h-full overflow-visible select-none"
      role="img"
      aria-label="3D ultrasound workstation with ultrasound monitor illustration"
    >
      <defs>
        <radialGradient id="torus-illust-glow-1" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#DDD6FE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="torus-desk-top-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F1FD" />
          <stop offset="100%" stopColor="#DDD3F6" />
        </linearGradient>
        <linearGradient id="torus-screen-cone" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#8B72C8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4A3482" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* Soft lavender spotlight + hover purple glow */}
      <ellipse
        cx="130"
        cy="86"
        rx="102"
        ry="48"
        fill="url(#torus-illust-glow-1)"
        className="torus-illust-hover-glow transition-opacity duration-300"
      />

      {/* Subtle grounded floor shadow */}
      <polygon
        points="130,84 196,110 130,136 64,110"
        fill="#E5DDF7"
        opacity="0.72"
      />

      {/* Floating Ultrasound Workstation */}
      <g className="torus-illust-float torus-illust-float-1">
        {/* Isometric console base */}
        <polygon
          points="130,80 188,103 130,127 72,103"
          fill="url(#torus-desk-top-1)"
          stroke="#C7B6EC"
          strokeWidth="1"
        />
        <polygon
          points="72,103 130,127 130,131 72,107"
          fill="#C5B3EB"
        />
        <polygon
          points="188,103 130,127 130,131 188,107"
          fill="#AE98DF"
        />

        {/* Console keypad controls */}
        <g fill="#FFFFFF" opacity="0.92">
          <polygon points="103,100 116,95 123,98 110,103" />
          <polygon points="118,94 130,89 137,92 125,97" />
          <polygon points="93,104 106,99 113,102 100,107" />
          <polygon points="108,105 121,100 128,103 115,108" />
          <polygon points="122,100 134,95 141,98 129,103" />
        </g>
        <ellipse cx="144" cy="103" rx="6" ry="3.2" fill="#8B6CD1" opacity="0.55" />

        {/* Monitor neck / stand */}
        <path
          d="M 122 86 L 138 86 L 138 103 C 133 105, 127 105, 122 103 Z"
          fill="#7D5BC7"
        />
        <path
          d="M 134 86 L 138 86 L 138 103 L 134 104 Z"
          fill="#5F3EA8"
        />

        {/* Monitor outer depth & front bezel */}
        <rect x="78" y="20" width="96" height="68" rx="9" fill="#9E84D8" />
        <rect
          x="73"
          y="20"
          width="95"
          height="68"
          rx="9"
          fill="#ECE6FA"
          stroke="#CFC0F1"
          strokeWidth="1.2"
        />

        {/* Dark purple ultrasound display */}
        <rect x="81" y="27" width="79" height="52" rx="5" fill="#2A1D4E" />

        {/* Monitor UI markers */}
        <rect x="86" y="33" width="14" height="2.4" rx="1.2" fill="#7D64BC" />
        <rect x="86" y="38" width="9" height="2.4" rx="1.2" fill="#634B9E" />
        <rect x="139" y="72" width="14" height="2.4" rx="1.2" fill="#7D64BC" />
        <circle cx="120.5" cy="83.5" r="1.8" fill="#7D5BC7" />

        {/* Ultrasound sector cone */}
        <path
          d="M 120.5 34 L 146 69 Q 120.5 76 95 69 Z"
          fill="url(#torus-screen-cone)"
          stroke="#A78BFA"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />

        {/* Animated ultrasound wave arcs on the monitor */}
        <path
          d="M 111 47 Q 120.5 41 130 47"
          fill="none"
          stroke="#DDD6FE"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="torus-us-wave torus-us-wave-1"
        />
        <path
          d="M 105 56 Q 120.5 47 136 56"
          fill="none"
          stroke="#EDE9FE"
          strokeWidth="2"
          strokeLinecap="round"
          className="torus-us-wave torus-us-wave-2"
        />
        <path
          d="M 99 65 Q 120.5 53 142 65"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          className="torus-us-wave torus-us-wave-3"
        />

        {/* Decorative left plus */}
        <path
          d="M 55 46 V 56 M 50 51 H 60"
          stroke="#9E85D4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Floating circular medical plus badge */}
        <g>
          <circle cx="187" cy="60" r="15" fill="#DDD3F6" opacity="0.5" transform="translate(0, 2)" />
          <circle
            cx="187"
            cy="60"
            r="14.5"
            fill="#FFFFFF"
            stroke="#DCD2F5"
            strokeWidth="1.2"
          />
          <path
            d="M 187 53 V 67 M 180 60 H 194"
            stroke="#6D28D9"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

function PatientCareIllustration() {
  return (
    <svg
      viewBox="0 0 260 148"
      className="w-full h-full overflow-visible select-none"
      role="img"
      aria-label="3D patient examination bed with patient and healthcare symbol illustration"
    >
      <defs>
        <radialGradient id="torus-illust-glow-2" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#DDD6FE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="torus-bed-mattress" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF8FF" />
          <stop offset="100%" stopColor="#E1D7F7" />
        </linearGradient>
      </defs>

      {/* Soft lavender spotlight */}
      <ellipse
        cx="130"
        cy="86"
        rx="102"
        ry="48"
        fill="url(#torus-illust-glow-2)"
        className="torus-illust-hover-glow transition-opacity duration-300"
      />

      {/* Grounded floor shadow mat */}
      <polygon
        points="130,84 198,110 130,136 62,110"
        fill="#E5DDF7"
        opacity="0.72"
      />

      {/* Floating Patient Examination Bed */}
      <g className="torus-illust-float torus-illust-float-2">
        {/* Bed legs */}
        <polygon points="88,92 98,96 98,117 88,113" fill="#7D5BC7" />
        <polygon points="98,96 105,93 105,114 98,117" fill="#5D3CA4" />
        <polygon points="150,79 160,83 160,104 150,100" fill="#7D5BC7" />
        <polygon points="160,83 167,80 167,101 160,104" fill="#5D3CA4" />

        {/* Bed purple frame base */}
        <polygon points="141,58 183,75 113,103 71,86" fill="#9D7CE0" />
        <polygon points="71,86 113,103 113,110 71,93" fill="#7D5BC7" />
        <polygon points="113,103 183,75 183,82 113,110" fill="#5F3EA8" />

        {/* Mattress top */}
        <polygon
          points="141,53 181,69 113,97 73,81"
          fill="url(#torus-bed-mattress)"
          stroke="#D3C4F4"
          strokeWidth="0.9"
        />
        <polygon points="73,81 113,97 113,102 73,86" fill="#E3DAF7" />
        <polygon points="113,97 181,69 181,74 113,102" fill="#C9B8EE" />

        {/* Pillow */}
        <polygon points="84,74 102,67 115,72 97,79" fill="#FFFFFF" />
        <polygon points="84,74 97,79 97,83 84,78" fill="#DCD1F4" />

        {/* Patient resting calmly on bed */}
        <g>
          {/* Patient head */}
          <circle cx="98" cy="67" r="7.5" fill="#2E2249" />
          <circle cx="100" cy="68.5" r="6" fill="#E9C2A4" />

          {/* Gown & lower blanket */}
          <path
            d="M 103 72 C 110 66, 122 65, 130 69 L 138 73 L 116 82 L 103 77 Z"
            fill="#9B7BE0"
          />
          <path
            d="M 129 69 L 160 66 C 165 66, 168 69, 164 72 L 136 83 L 122 77 Z"
            fill="#483676"
          />
          {/* Relaxed arm */}
          <path
            d="M 109 73 L 127 77"
            stroke="#E5BC9D"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </g>

        {/* Left decorative plus */}
        <path
          d="M 56 54 V 64 M 51 59 H 61"
          stroke="#9E85D4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Dotted signal trail to heartbeat bubble */}
        <circle cx="137" cy="54" r="1.4" fill="#9E85D4" />
        <circle cx="144" cy="49" r="1.6" fill="#8A6AC8" />
        <circle cx="151" cy="45" r="1.4" fill="#9E85D4" />

        {/* Healthcare heartbeat symbol badge with subtle pulse */}
        <g>
          <circle cx="176" cy="36" r="19" fill="#DDD3F6" opacity="0.45" transform="translate(0, 2)" />
          <circle
            cx="176"
            cy="36"
            r="17.5"
            fill="#FFFFFF"
            stroke="#DCD2F5"
            strokeWidth="1.2"
          />
          <g className="torus-heart-pulse" style={{ transformOrigin: '176px 36px' }}>
            <path
              d="M 176 44.5 C 176 44.5, 166.5 38.8, 166.5 32.8 C 166.5 29.8, 168.9 27.6, 171.7 27.6 C 173.6 27.6, 175.2 28.6, 176 30.1 C 176.8 28.6, 178.4 27.6, 180.3 27.6 C 183.1 27.6, 185.5 29.8, 185.5 32.8 C 185.5 38.8, 176 44.5, 176 44.5 Z"
              fill="#7C53CE"
            />
            <path
              d="M 168 35.5 H 172.2 L 174 32 L 176.5 39 L 178.7 34 L 180.2 35.5 H 184"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

function DiagnosticCenterIllustration() {
  return (
    <svg
      viewBox="0 0 260 148"
      className="w-full h-full overflow-visible select-none"
      role="img"
      aria-label="3D modern healthcare diagnostic center building illustration"
    >
      <defs>
        <radialGradient id="torus-illust-glow-3" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#DDD6FE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="torus-cross-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#DDD6FE" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft lavender spotlight */}
      <ellipse
        cx="130"
        cy="88"
        rx="104"
        ry="48"
        fill="url(#torus-illust-glow-3)"
        className="torus-illust-hover-glow transition-opacity duration-300"
      />

      {/* Grounded floor shadow */}
      <polygon
        points="130,78 206,108 130,138 54,108"
        fill="#E5DDF7"
        opacity="0.72"
      />

      {/* Floating Modern Healthcare Building */}
      <g className="torus-illust-float torus-illust-float-3">
        {/* Isometric platform */}
        <polygon
          points="130,73 196,100 130,128 64,100"
          fill="#EDE7FA"
          stroke="#D3C4F4"
          strokeWidth="0.9"
        />
        <polygon points="64,100 130,128 130,132 64,104" fill="#C9B8EE" />
        <polygon points="196,100 130,128 130,132 196,104" fill="#AE98DF" />

        {/* Left wing (light facade) */}
        <polygon points="78,57 116,42 146,54 108,69" fill="#F2ECFD" />
        <polygon points="78,57 108,69 108,108 78,96" fill="#FFFFFF" />
        {/* Left wing windows */}
        <g fill="#5C4496">
          <polygon points="84,67 91,70 91,78 84,75" />
          <polygon points="95,72 102,75 102,83 95,80" />
          <polygon points="84,82 91,85 91,93 84,90" />
          <polygon points="95,87 102,90 102,98 95,95" />
        </g>

        {/* Right wing */}
        <polygon points="130,45 156,35 182,46 156,56" fill="#EFE9FC" />
        <polygon points="156,56 182,46 182,94 156,104" fill="#6F4BB8" />
        <g fill="#452D7C" opacity="0.72">
          <polygon points="163,60 175,55 175,65 163,70" />
          <polygon points="163,75 175,70 175,80 163,85" />
        </g>

        {/* Center tower */}
        <polygon points="103,31 135,18 164,30 132,43" fill="#FAF8FF" />
        <polygon points="103,31 132,43 132,116 103,104" fill="#F6F2FD" />
        <polygon points="132,43 164,30 164,103 132,116" fill="#8C6AD3" />

        {/* Entrance doorway & canopy */}
        <polygon points="138,94 154,87 154,107 138,114" fill="#4C3384" />
        <polygon points="145,91 148,90 148,110 145,111" fill="#8A68D1" />
        <polygon points="128,85 156,74 166,78 138,89" fill="#FFFFFF" />
        <polygon points="128,85 138,89 138,92 128,88" fill="#C9B8EE" />

        {/* Subtle aura behind medical cross symbol */}
        <circle
          cx="148"
          cy="56"
          r="16"
          fill="url(#torus-cross-aura)"
          className="torus-cross-glow"
        />

        {/* Medical cross symbol on center tower with subtle glow */}
        <g className="torus-cross-glow" style={{ transformOrigin: '148px 56px' }}>
          <path
            d="M 148 48 V 64 M 141 58.5 L 155 53"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </g>

        {/* Decorative left plus and dotted arc on right */}
        <path
          d="M 66 47 V 57 M 61 52 H 71"
          stroke="#9E85D4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 171 39 Q 178 43 185 33"
          fill="none"
          stroke="#A88FE0"
          strokeWidth="1.3"
          strokeDasharray="2.5 3"
          strokeLinecap="round"
        />
        <circle cx="187" cy="30" r="2.8" fill="#9E85D4" />
      </g>
    </svg>
  );
}

export default function StakeholderIllustration({ id }) {
  switch (id) {
    case 'radiologists':
      return <RadiologistWorkstationIllustration />;
    case 'patients':
      return <PatientCareIllustration />;
    case 'diagnostic-centers':
      return <DiagnosticCenterIllustration />;
    default:
      return null;
  }
}
