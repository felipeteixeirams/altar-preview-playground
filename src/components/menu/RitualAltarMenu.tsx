import { useState } from 'react';
import { useHydrated } from '@tanstack/react-router';
import { Sword, Trophy, ScrollText, Settings, Volume2, VolumeX, Maximize, Minimize, Sparkles } from 'lucide-react';
import chapel from '../../assets/ritual-chapel.png.asset.json';
import { AltarObject } from './AltarObjects';
import { IronFrame } from './IronFrame';
import { MenuPanels } from './MenuPanels';
import { defaultSettings, formatScore, type MenuAction, type RitualAltarMenuProps } from './types';
const actions: { id: MenuAction; label: string; objectLabel: string; hint: string; icon: typeof Sword }[] = [
  { id: 'start', label: 'INICIAR JOGO', objectLabel: 'Espada ritual — Iniciar jogo', hint: 'A JORNADA COMEÇA AQUI', icon: Sword },
  { id: 'records', label: 'RECORDES', objectLabel: 'Baú encantado — Recordes', hint: 'AS LENDAS PERMANECEM', icon: Trophy },
  { id: 'controls', label: 'CONTROLES', objectLabel: 'Grimório — Controles', hint: 'CONHECIMENTO É PODER', icon: ScrollText },
  { id: 'settings', label: 'AJUSTES', objectLabel: 'Engrenagens — Ajustes', hint: 'PREPARE SUA JORNADA', icon: Settings },
];
export function RitualAltarMenu({ highScore = 0, records = [], settings = defaultSettings, onStartGame, onUpdateSettings }: RitualAltarMenuProps) {
  const [active, setActive] = useState<MenuAction | null>(null);
  const [panel, setPanel] = useState<MenuAction | null>(null);
  const [effects, setEffects] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [screenMessage, setScreenMessage] = useState('');
  const hydrated = useHydrated();
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) { await document.exitFullscreen(); setFullscreen(false); }
      else { await document.documentElement.requestFullscreen(); setFullscreen(true); }
    } catch { setScreenMessage('Tela cheia não está disponível neste navegador.'); }
  }
  function open(action: MenuAction) { setActive(action); setPanel(action); }
  const current = actions.find(a => a.id === active);
  return <main className={`ritual-page ${effects ? '' : 'effects-paused'}`} data-ready={hydrated ? 'true' : 'false'}><div className="ambient-backdrop"/><div className="ritual-shell"><div className="ritual-stage"><div className="chapel-scene" style={{ filter: `brightness(${settings.brightness / 100})` }}><img className="chapel-image" src={chapel.url} alt="Capela gótica com altar de pedra e lua de sangue na janela" width="1792" height="1008" fetchPriority="high"/><div className="scene-vignette"/><div className="window-rain" aria-hidden="true"/><div className="lightning" aria-hidden="true"/><div className="ground-fog" aria-hidden="true"/><div className="scene-objects">{actions.map(({ id, objectLabel }) => <button key={id} className={`altar-hotspot hotspot-${id} ${active === id ? 'is-active' : ''}`} aria-label={objectLabel} data-testid={`object-${id}`} onPointerEnter={() => setActive(id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(id)} onBlur={() => setActive(null)} onClick={() => open(id)}><span className="object-aura"/><AltarObject action={id}/>{(id === 'start' || id === 'records') && <span className={`particles particles-${id}`} aria-hidden="true">{Array.from({length: 12}, (_, i) => <i key={i} style={{ left: `${15 + (i * 17) % 72}%`, animationDelay: `${-i * .57}s`, animationDuration: `${3 + i % 3}s` }}/>)}</span>}<span className="object-tooltip">{actions.find(a => a.id === id)?.label}</span></button>)}</div></div><header className="ritual-header"><div className="score-plate"><Trophy size={14}/><span>RECORDE</span><strong>{formatScore(highScore)}</strong></div><div className="title-plaque"><div className="title-flourish">✦</div><p className="title-eyebrow">UMA JORNADA ALÉM DA LUZ</p><h1>PIXEL ODYSSEY</h1><p className="title-subtitle">CRÔNICAS SOMBRIAS</p><div className="title-bottom-flourish">— ◇ —</div></div><div className="header-tools"><button aria-label={settings.volume === 0 ? 'Ativar som' : 'Silenciar som'} title="Som" onClick={() => onUpdateSettings({ ...settings, volume: settings.volume === 0 ? 70 : 0 })}>{settings.volume === 0 ? <VolumeX size={18}/> : <Volume2 size={18}/>}</button><button aria-label={fullscreen ? 'Sair da tela cheia' : 'Tela cheia'} title="Tela cheia" onClick={toggleFullscreen}>{fullscreen ? <Minimize size={18}/> : <Maximize size={18}/>}</button></div></header><div className="scene-caption"><span className="caption-line"/><p>{current ? current.hint : 'O DESTINO AGUARDA AQUELES QUE OUSAM'}</p><span className="caption-line"/></div><nav className="menu-dock" aria-label="Menu principal"><p className="menu-instruction">TOQUE NOS OBJETOS DO ALTAR OU NAS PLACAS ABAIXO</p><div className="menu-buttons">{actions.map(({ id, label, icon: Icon }) => <button key={id} className={`metal-button menu-button ${active === id ? 'is-active' : ''} ${id === 'start' ? 'start-button' : ''}`} onPointerEnter={() => setActive(id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(id)} onBlur={() => setActive(null)} onClick={() => open(id)}><Icon size={23} strokeWidth={1.5}/><span>{label}</span><span className="button-rivet left"/><span className="button-rivet right"/></button>)}</div></nav><IronFrame/></div><footer className="world-footer"><span>◆ <span>DARK FANTASY · ACTION RPG</span></span><button aria-pressed={!effects} onClick={() => setEffects(!effects)}><Sparkles size={12}/>{effects ? 'ATMOSFERA ATIVA' : 'ATMOSFERA PAUSADA'}</button><span>O ABISMO ESTÁ À SUA ESPERA ◆</span></footer></div><p className="screen-message" role="status">{screenMessage}</p><MenuPanels action={panel} onClose={() => { setPanel(null); setActive(null); }} onStart={config => { setPanel(null); onStartGame(config); }} records={records} settings={settings} onChange={onUpdateSettings}/></main>;
}
