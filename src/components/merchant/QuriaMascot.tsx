import { quriaMiscellaneousProducts } from "../../data/quriaServices";

const serviceLabels = quriaMiscellaneousProducts.map((product) => product.name);

export function QuriaMascot() {
  const tickerItems = [...serviceLabels, ...serviceLabels];

  return (
    <div className="quria-mascot-rail" aria-hidden="true">
      <div className="quria-mascot-rail-inner">
        <div className="quria-mascot-rail-meta">
          <span className="quria-mascot-rail-badge">Quria Service Products</span>
          <span className="quria-mascot-rail-divider" />
          {/* <span className="quria-mascot-rail-sub">Miscellaneous</span> */}
        </div>

        <div className="quria-mascot-ticker-viewport">
          <div className="quria-mascot-ticker">
            {tickerItems.map((label, index) => (
              <span key={`${label}-${index}`} className="quria-mascot-ticker-item">
                <span className="quria-mascot-ticker-dot" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="quria-mascot-walker">
          <div className="quria-mascot-shadow" />
          <svg
            className="quria-mascot-body"
            width="52"
            height="56"
            viewBox="0 0 52 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="quria-mascot-tail"
              d="M8 28C2 24 0 16 4 10C6 14 8 20 10 24"
              stroke="#4F11FF"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <circle className="quria-mascot-tail-tip" cx="4" cy="10" r="3" fill="#FBBF24" />

            <ellipse cx="26" cy="34" rx="16" ry="14" fill="#5B21F6" />
            <ellipse cx="26" cy="36" rx="10" ry="9" fill="#F5F0FF" />

            <circle cx="26" cy="18" r="13" fill="#5B21F6" />
            <ellipse cx="26" cy="20" rx="9" ry="8" fill="#F5F0FF" />

            <path d="M16 10L14 2L22 8Z" fill="#5B21F6" />
            <path d="M36 10L38 2L30 8Z" fill="#5B21F6" />
            <path d="M17 9L15.5 4L20 7.5Z" fill="#C4B5FD" />
            <path d="M35 9L36.5 4L32 7.5Z" fill="#C4B5FD" />

            <circle cx="21" cy="18" r="1.8" fill="#1A1635" />
            <circle cx="31" cy="18" r="1.8" fill="#1A1635" />
            <circle cx="21.8" cy="17.2" r="0.6" fill="#fff" />
            <circle cx="31.8" cy="17.2" r="0.6" fill="#fff" />
            <ellipse cx="26" cy="22" rx="2" ry="1.2" fill="#FDA4AF" />
            <path
              d="M24 21.5Q26 23 28 21.5"
              stroke="#1A1635"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />

            <circle cx="17" cy="21" r="2.5" fill="#FDA4AF" opacity="0.45" />
            <circle cx="35" cy="21" r="2.5" fill="#FDA4AF" opacity="0.45" />

            <g className="quria-mascot-legs">
              <rect x="17" y="44" width="5" height="8" rx="2.5" fill="#4F11FF" />
              <rect x="30" y="44" width="5" height="8" rx="2.5" fill="#4F11FF" />
              <rect x="17" y="50" width="5" height="4" rx="2" fill="#F5F0FF" />
              <rect x="30" y="50" width="5" height="4" rx="2" fill="#F5F0FF" />
            </g>

            <g className="quria-mascot-package">
              <rect x="33" y="28" width="14" height="11" rx="2" fill="#0D9488" />
              <path d="M33 31H47" stroke="#5EEAD4" strokeWidth="1" />
              <path d="M40 28V39" stroke="#5EEAD4" strokeWidth="0.8" />
              <text
                x="40"
                y="37"
                textAnchor="middle"
                fill="#fff"
                fontSize="5.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                Q
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
