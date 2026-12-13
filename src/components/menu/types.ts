export type MenuAction = 'start' | 'records' | 'controls' | 'settings';
export type HeroClass = 'GUERREIRO' | 'MAGO' | 'ASSASSINO';
export type Gender = 'MASCULINO' | 'FEMININO';
export interface GameConfig { heroClass: HeroClass; gender: Gender; act: 1 | 2 | 3 }
export interface MenuSettings { volume: number; brightness: number; screenShake: number; touchControls: boolean }
export interface GameRecord { name: string; score: number; heroClass?: HeroClass; act?: number }
export interface RitualAltarMenuProps {
  highScore?: number;
  records?: GameRecord[];
  settings?: MenuSettings;
  onStartGame: (config: GameConfig) => void;
  onUpdateSettings: (settings: MenuSettings) => void;
}
export const defaultSettings: MenuSettings = { volume: 70, brightness: 100, screenShake: 40, touchControls: true };
export function formatScore(score: number) { return Math.max(0, Math.floor(Number.isFinite(score) ? score : 0)).toString().padStart(6, '0'); }
export function rankRecords(records: GameRecord[]) { return records.toSorted((a, b) => b.score - a.score); }
