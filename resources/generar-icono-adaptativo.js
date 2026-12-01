/**
 * Genera las dos capas del icono adaptativo de Android (mipmap-*/ic_launcher_background.png
 * y ic_launcher_foreground.png) a partir de resources/icon-foreground.png.
 *
 * Por que existe este script y no se usa solo `capacitor-assets`:
 * capacitor-assets genera el foreground a 192px (tamano de icono legacy) en vez de los
 * 432px que pide el lienzo adaptativo de 108dp, y aplica un inset del 16.7% a AMBAS capas,
 * lo que deja el logo pegado al borde de la mascara. Aqui se controla el tamano por densidad
 * y el margen del logo.
 *
 * Uso:  node resources/generar-icono-adaptativo.js
 *
 * Si vuelves a lanzar `npx capacitor-assets generate`, sobreescribira estas capas:
 * ejecuta este script despues para recuperarlas.
 */
const sharp = require('sharp');

const RED = '#FC231A';                 // color de fondo de la marca
const BIRD = 0.46;                     // alto del logo respecto al lienzo (la mascara solo ensena el 66.7% central)
const DENS = { ldpi: 81, mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 };
const RES = 'android/app/src/main/res';

(async () => {
  const bird = await sharp('resources/icon-foreground.png').trim({ threshold: 1 }).toBuffer();

  for (const [dens, S] of Object.entries(DENS)) {
    const dir = `${RES}/mipmap-${dens}`;

    await sharp({ create: { width: S, height: S, channels: 4, background: RED } })
      .png().toFile(`${dir}/ic_launcher_background.png`);

    const fg = await sharp(bird).resize({ height: Math.round(S * BIRD), fit: 'inside' }).toBuffer();
    await sharp({ create: { width: S, height: S, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: fg, gravity: 'center' }])
      .png().toFile(`${dir}/ic_launcher_foreground.png`);

    console.log(`${dens.padEnd(8)} lienzo ${S}px`);
  }
})();
