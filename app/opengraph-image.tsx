import { ImageResponse } from 'next/og'

export const alt = 'NEGARIT Legal Service — Legal support with clarity and purpose'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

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
          background: '#14130f',
          color: '#f6f3ee',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 999,
              background: '#f0690f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 999,
                background: '#14130f',
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 26, letterSpacing: 7, fontWeight: 700 }}>NEGARIT</span>
            <span style={{ fontSize: 16, letterSpacing: 5, color: '#f0690f', marginTop: 6 }}>
              LEGAL SERVICE
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 86,
              lineHeight: 1.04,
              fontWeight: 700,
              letterSpacing: -2,
              maxWidth: 940,
            }}
          >
            Legal support with clarity and purpose
          </div>
          <div
            style={{
              width: 96,
              height: 8,
              borderRadius: 999,
              background: '#f0690f',
              marginTop: 36,
            }}
          />
        </div>

        <div style={{ fontSize: 24, color: 'rgba(246, 243, 238, 0.65)' }}>
          A starting point for individuals and businesses seeking professional legal support.
        </div>
      </div>
    ),
    size,
  )
}
