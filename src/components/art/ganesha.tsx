/** Shri Ganesha line portrait, built from strokes so GSAP can draw it (class "gl") and then fill it ("gf"). */
const mirror = "translate(400 0) scale(-1 1)";

function Ear() {
  return (
    <>
      <path
        className="gf"
        fill="var(--c-sindoor)"
        d="M136 156C96 112 38 124 30 178C24 226 56 268 104 262C128 258 142 240 146 224Z"
      />
      <path
        className="gl"
        d="M136 156C96 112 38 124 30 178C24 226 56 268 104 262C128 258 142 240 146 224"
      />
      <path className="gl thin" d="M124 172C98 146 62 154 56 186C52 216 76 242 108 238" />
      <path className="gl thin" d="M112 182C96 168 78 174 75 192C73 208 88 222 108 218" />
    </>
  );
}

export function Ganesha({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ear />
        <g transform={mirror}>
          <Ear />
        </g>
        {/* crown */}
        <path
          className="gf"
          fill="var(--c-gold)"
          d="M150 112Q154 64 200 22Q246 64 250 112Q200 92 150 112Z"
        />
        <path
          className="gf"
          fill="var(--c-marigold)"
          d="M136 134Q200 104 264 134L256 106Q200 82 144 106Z"
        />
        <path className="gl" d="M150 108Q154 64 200 22Q246 64 250 108" />
        <path className="gl" d="M136 134Q200 104 264 134L256 106Q200 82 144 106Z" />
        <path className="gl thin" d="M176 92Q178 64 200 42Q222 64 224 92Q200 84 176 92Z" />
        <path className="gl thin" d="M152 122Q200 98 248 122" />
        <circle className="gl" cx="200" cy="14" r="7" />
        <circle className="gl thin" cx="200" cy="72" r="7" />
        {/* face and trunk */}
        <path
          className="gf"
          fill="var(--c-kesar)"
          d="M136 140Q200 108 264 140C284 178 274 222 246 250C246 306 226 354 172 368C112 380 68 348 74 304C80 272 114 260 136 280C148 294 144 312 128 314C116 314 112 302 104 308C98 322 114 338 142 334C168 328 168 288 158 252C128 224 116 178 136 140Z"
        />
        <path
          className="gl"
          d="M136 140C116 178 128 224 158 252C168 288 168 328 142 334C114 338 98 322 104 308C112 302 116 314 128 314C144 312 148 294 136 280C114 260 80 272 74 304C68 348 112 380 172 368C226 354 246 306 246 250C274 222 284 178 264 140"
        />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            className="gl thin"
            d={`M${176 + i * 3} ${268 + i * 20}Q${204 + i * 2} ${276 + i * 20} ${238 - i * 6} ${266 + i * 21}`}
          />
        ))}
        {/* eyes */}
        {[0, 1].map((i) => (
          <g key={i} transform={i ? mirror : undefined}>
            <path className="gl" d="M148 196Q168 214 190 200" />
            <path className="gl thin" d="M158 205l-4 8M168 208l-1 9M179 206l3 8" />
            <path className="gl thin" d="M146 180Q168 162 192 178" />
          </g>
        ))}
        {/* tilak */}
        <path className="gl red" d="M200 138Q192 158 200 178Q208 158 200 138Z" />
        <path
          className="gl thin"
          d="M176 150Q200 142 224 150M174 161Q200 153 226 161M176 172Q200 164 224 172"
        />
        {/* tusks */}
        <path className="gf" fill="var(--c-khadi)" d="M246 246Q270 262 292 250Q276 276 244 264Z" />
        <path className="gl" d="M246 246Q270 262 292 250Q276 276 244 264" />
        <path className="gf" fill="var(--c-khadi)" d="M156 248Q144 258 130 252Q138 266 160 264Z" />
        <path className="gl" d="M156 248Q144 258 130 252Q138 266 160 264" />
        {/* modak in the curl of the trunk */}
        <path
          className="gf"
          fill="var(--c-haldi)"
          d="M118 262Q104 284 112 294H138Q146 284 132 262Q125 248 118 262Z"
          transform="translate(-4 8)"
        />
        <path
          className="gl thin"
          d="M118 262Q104 284 112 294H138Q146 284 132 262Q125 248 118 262ZM125 258V292M117 270Q114 284 118 292M133 270Q136 284 132 292"
          transform="translate(-4 8)"
        />
      </g>
    </svg>
  );
}
