export type MotifId =
  | 'manor'
  | 'city'
  | 'links'
  | 'liner'
  | 'study'
  | 'train'
  | 'village'
  | 'cliff'
  | 'typewriter'
  | 'nile'
  | 'island'
  | 'garden'
  | 'notice'
  | 'crooked';

export type CoverLayout = 'top' | 'center' | 'bottom';

export type CoverStyle = {
  id: string;
  label: string;
  motif: MotifId;
  layout: CoverLayout;
  bg: string;
  bg2: string;
  ink: string;
  accent: string;
  mid: string;
};

export const COVER_STYLES: CoverStyle[] = [
  { id: 'manor-emerald', label: 'Emerald Manor', motif: 'manor', layout: 'bottom', bg: '#1F3D30', bg2: '#12251D', ink: '#F3E7CC', accent: '#D6B46A', mid: '#6F8C68' },
  { id: 'city-navy', label: 'Navy Fog', motif: 'city', layout: 'bottom', bg: '#17284A', bg2: '#0C1730', ink: '#F2E6CD', accent: '#C9553F', mid: '#5D708F' },
  { id: 'links-ochre', label: 'Ochre Links', motif: 'links', layout: 'bottom', bg: '#6A4420', bg2: '#2B2215', ink: '#F4E8CE', accent: '#C8553E', mid: '#9C7A3B' },
  { id: 'liner-amber', label: 'Amber Liner', motif: 'liner', layout: 'bottom', bg: '#1B4650', bg2: '#0E2931', ink: '#F3E3C4', accent: '#D68136', mid: '#2F7780' },
  { id: 'manor-burgundy', label: 'Burgundy Chimneys', motif: 'manor', layout: 'center', bg: '#5B1D2A', bg2: '#290E16', ink: '#F4E7CF', accent: '#D8B26A', mid: '#8B3A3E' },
  { id: 'study-teal', label: 'Teal Study', motif: 'study', layout: 'bottom', bg: '#17464A', bg2: '#0C282C', ink: '#F3E7CF', accent: '#D58B3B', mid: '#3F7D7A' },
  { id: 'train-cobalt', label: 'Cobalt Train', motif: 'train', layout: 'top', bg: '#1A3792', bg2: '#0C1D50', ink: '#F2E8D4', accent: '#D8B36A', mid: '#4E72C2' },
  { id: 'village-sage', label: 'Sage Village', motif: 'village', layout: 'bottom', bg: '#53694F', bg2: '#253225', ink: '#F4EBD7', accent: '#D9957F', mid: '#8FA27F' },
  { id: 'cliff-coral', label: 'Coral Cliff', motif: 'cliff', layout: 'center', bg: '#8F3D2D', bg2: '#331A1A', ink: '#F7E9D2', accent: '#F0C36A', mid: '#4A8A8C' },
  { id: 'train-midnight', label: 'Midnight Express', motif: 'train', layout: 'bottom', bg: '#111B33', bg2: '#070D1C', ink: '#F5EAD4', accent: '#D9893D', mid: '#2D3D60' },
  { id: 'typewriter-mustard', label: 'Mustard Typewriter', motif: 'typewriter', layout: 'top', bg: '#23272B', bg2: '#101214', ink: '#F4E7C8', accent: '#D9A331', mid: '#C9962F' },
  { id: 'nile-turquoise', label: 'Turquoise Nile', motif: 'nile', layout: 'bottom', bg: '#0F5C63', bg2: '#082F35', ink: '#F5E8CE', accent: '#E0B96D', mid: '#3B9CA0' },
  { id: 'island-storm', label: 'Storm Island', motif: 'island', layout: 'center', bg: '#2F4254', bg2: '#101A24', ink: '#F2E9D8', accent: '#D45A44', mid: '#5C7A8C' },
  { id: 'garden-olive', label: 'Olive Garden', motif: 'garden', layout: 'bottom', bg: '#4B5335', bg2: '#222819', ink: '#F4E9D2', accent: '#D9B37F', mid: '#8E9A6A' },
  { id: 'notice-plum', label: 'Plum Notice', motif: 'notice', layout: 'top', bg: '#4E2040', bg2: '#230E1D', ink: '#F4E7D5', accent: '#E2AB94', mid: '#8A506E' },
  { id: 'cove-turquoise', label: 'Turquoise Cove', motif: 'cliff', layout: 'bottom', bg: '#1D6B74', bg2: '#0C3941', ink: '#F6EAD0', accent: '#E0703C', mid: '#63B7B4' },
  { id: 'crooked-umber', label: 'Crooked Umber', motif: 'crooked', layout: 'bottom', bg: '#3F2A20', bg2: '#1E130E', ink: '#F4E7D0', accent: '#DD9048', mid: '#7C5842' },
  { id: 'paddington-crimson', label: 'Crimson Platform', motif: 'train', layout: 'bottom', bg: '#5A1A22', bg2: '#2A0C10', ink: '#F6E9D2', accent: '#DBA85A', mid: '#A34747' },
  { id: 'gipsy-amber', label: 'Gipsy Amber', motif: 'manor', layout: 'bottom', bg: '#3B2F1E', bg2: '#1A140B', ink: '#F5E9D0', accent: '#E3B85A', mid: '#9A7A45' }
];

const FALLBACK = COVER_STYLES[9];
const MAP = new Map(COVER_STYLES.map(s => [s.id, s]));

export function getCoverStyle(id?: string | null): CoverStyle {
  return (id && MAP.get(id)) || FALLBACK;
}

export function coverVars(style: CoverStyle): Record<string, string> {
  return {
    '--c-bg': style.bg,
    '--c-bg2': style.bg2,
    '--c-ink': style.ink,
    '--c-accent': style.accent,
    '--c-mid': style.mid
  };
}
