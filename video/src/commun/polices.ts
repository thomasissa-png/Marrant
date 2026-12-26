import {continueRender, delayRender, staticFile} from 'remotion';

export const POLICE = 'Jakarta';
const attente = delayRender('polices');
Promise.all(
  ([['Bold', '700'], ['ExtraBold', '800']] as const).map(async ([nom, poids]) => {
    const f = new FontFace(POLICE, `url(${staticFile(`fonts/PlusJakartaSans-${nom}.ttf`)})`, {weight: poids});
    await f.load();
    (document.fonts as unknown as {add: (f: FontFace) => void}).add(f);
  }),
).then(() => continueRender(attente));
