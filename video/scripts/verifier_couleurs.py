"""Refuse toute couleur hors charte dans les scènes de la troupe (docs/design/design-system.md). Usage : verifier_couleurs.py"""
import re
import sys
from pathlib import Path

CHARTE = {
    '#0D0D0D', '#1A1A1A', '#1F1F1F', '#2A2A2A',  # noirs du site
    '#6D28D9', '#7C3AED', '#8B5CF6', '#A78BFA',  # violets de la marque
    '#2E1065', '#4C1D95', '#C4B5FD', '#DDD6FE', '#EDE9FE',  # ombres et lumières des mêmes violets
    '#FFFFFF',
}
fautes = [f'{p.name} : {c}' for p in sorted((Path(__file__).parent.parent / 'src' / 'troupe').rglob('*.tsx'))
          for c in re.findall(r'#[0-9A-Fa-f]{6}\b', p.read_text()) if c.upper() not in CHARTE]
print('\n'.join(fautes) or 'Couleurs : toutes dans la charte.')
sys.exit(bool(fautes))
