import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const alt = 'WasteLink: temukan pengepul limbah di sekitar Anda';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Gambar share (Open Graph + Twitter) 1200×630, dirender saat build dari komponen ini.
 * Font ada di src/app/_og/ (TTF statis Montserrat + Nunito, karena satori tidak membaca woff2/variable font).
 * Warna mengikuti token di globals.css: bg #FFFFFF, ink #0E1411, muted #57625C, primary #087443.
 */
export default async function OpengraphImage() {
  const [display, sans500, sans700, mark] = await Promise.all([
    readFile(path.join(process.cwd(), 'src/app/_og/montserrat-800.ttf')),
    readFile(path.join(process.cwd(), 'src/app/_og/nunito-500.ttf')),
    readFile(path.join(process.cwd(), 'src/app/_og/nunito-700.ttf')),
    readFile(path.join(process.cwd(), 'public/logo-mark.png')),
  ]);
  const markSrc = `data:image/png;base64,${mark.toString('base64')}`;

  const headline = { display: 'flex', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 96, lineHeight: 1, letterSpacing: -2.5, color: '#0E1411' } as const;

  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', flex: 1, padding: '64px 80px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
            <div style={{ display: 'flex', fontFamily: 'Nunito', fontWeight: 700, fontSize: 24, letterSpacing: 2.4, color: '#57625C' }}>
              DIREKTORI PENGEPUL LIMBAH
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={headline}>Temukan</div>
              <div style={headline}>pengepul</div>
              <div style={headline}>limbah</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'Nunito', fontWeight: 700, fontSize: 30, color: '#087443' }}>
              wastelinkhub.app
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 400 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} width={360} height={273} alt="" />
          </div>
        </div>

        <div style={{ display: 'flex', height: 16, background: '#087443', marginTop: 40 }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Montserrat', data: display, weight: 800, style: 'normal' },
        { name: 'Nunito', data: sans500, weight: 500, style: 'normal' },
        { name: 'Nunito', data: sans700, weight: 700, style: 'normal' },
      ],
    }
  );
}
