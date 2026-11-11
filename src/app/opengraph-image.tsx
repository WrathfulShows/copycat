import { ImageResponse } from 'next/og';

export const alt = 'CopyCat Hair Extensions — trade wholesale hair extensions and lashes';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(145deg, #E8D6C4 0%, #FAF7F2 60%, #F2EBE0 100%)',
          padding: '72px 80px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <span style={{ fontSize: 34, letterSpacing: 6, color: '#272726', fontWeight: 600 }}>
            COPYCAT
          </span>
          <span style={{ fontSize: 16, letterSpacing: 6, color: '#7e7e75' }}>
            HAIR EXTENSIONS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span style={{ fontSize: 22, letterSpacing: 8, color: '#8e6440' }}>
            TRADE WHOLESALE · IRELAND &amp; UK
          </span>
          <span style={{ fontSize: 88, lineHeight: 1, color: '#272726' }}>
            Hair extensions
          </span>
          <span style={{ fontSize: 88, lineHeight: 1, color: '#ad7e50', fontStyle: 'italic' }}>
            &amp; lash trays
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{ fontSize: 24, color: '#636360' }}>
            Injection tapes · Prebonds · Genius wefts · Sew-ins
          </span>
          <span style={{ fontSize: 20, letterSpacing: 4, color: '#7e7e75' }}>copycathair.ie</span>
        </div>
      </div>
    ),
    size
  );
}
