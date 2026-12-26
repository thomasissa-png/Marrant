import {Config} from '@remotion/cli/config';

// Chromium déjà présent dans l'environnement : pas de téléchargement.
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell');
Config.setConcurrency(2);
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCrf(22);
Config.setOverwriteOutput(true);
