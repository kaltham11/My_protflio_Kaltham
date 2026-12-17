/** The six areas of the exhibition, in walking order. */
export interface Room {
  id: string;
  key: 'entrance' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';
  name: string;
  label: string;
}

export const ROOMS: Room[] = [
  { id: '01', key: 'entrance', name: 'The Pavilion', label: 'Entrance' },
  { id: '02', key: 'about', name: 'Introduction Hall', label: 'About me' },
  { id: '03', key: 'skills', name: 'Hall of Forms', label: 'Skills' },
  { id: '04', key: 'projects', name: 'The Exhibition', label: 'Projects' },
  { id: '05', key: 'experience', name: 'The Timeline', label: 'Experience' },
  { id: '06', key: 'contact', name: 'The Terrace', label: 'Contact' },
];

/** Something a visitor can click inside a room. */
export type Selection =
  | { kind: 'tech'; index: number }
  | { kind: 'project'; index: number }
  | { kind: 'experience'; index: number }
  | { kind: 'contact'; index: number };

/** A clickable exhibit, with a hotspot shown over the 3D scene. */
export interface ExhibitInfo {
  id: string;
  room: number;
  label: string;
  selection: Selection | null; // null = just open the room
}
