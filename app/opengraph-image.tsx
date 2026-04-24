import { ImageResponse } from 'next/og'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px',
          background:
            'linear-gradient(180deg, rgba(249,243,232,1) 0%, rgba(239,227,209,1) 100%)',
          color: '#1d1f19',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
          }}
        >
          <div
            style={{
              height: '74px',
              width: '74px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '999px',
              backgroundColor: '#0e573e',
              color: 'white',
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '0.28em',
            }}
          >
            M
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '24px', letterSpacing: '0.24em', textTransform: 'uppercase' }}>
              Mirai
            </div>
            <div style={{ fontSize: '24px' }}>Design Studio</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '860px' }}>
          <div
            style={{
              fontSize: '74px',
              lineHeight: 1,
              letterSpacing: '-0.06em',
            }}
          >
            Websites that make premium businesses feel trusted fast.
          </div>
          <div style={{ fontSize: '30px', color: '#3e4238' }}>
            Strategy, copy structure, design, and development in one calm delivery stream.
          </div>
        </div>
      </div>
    ),
    size,
  )
}
