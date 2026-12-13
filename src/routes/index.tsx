import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Sword, ArrowLeft } from 'lucide-react';
import { RitualAltarMenu } from '../components/menu/RitualAltarMenu';
import { defaultSettings, type GameConfig } from '../components/menu/types';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Pixel Odyssey — Crônicas Sombrias' },
    { name: 'description', content: 'Diante do altar, escolha seu herói e prepare sua jornada pelas Crônicas Sombrias.' },
    { property: 'og:title', content: 'Pixel Odyssey — Crônicas Sombrias' },
    { property: 'og:description', content: 'Uma jornada além da luz. Explore o altar interativo de Pixel Odyssey.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});
function Index() {
  const [settings, setSettings] = useState(defaultSettings);
  const [started, setStarted] = useState<GameConfig | null>(null);
  return <><RitualAltarMenu highScore={0} records={[]} settings={settings} onStartGame={setStarted} onUpdateSettings={setSettings}/>{started && <div className="journey-preview" role="dialog" aria-modal="true" aria-labelledby="journey-title"><Sword size={48}/><p className="section-label">CONFIGURAÇÃO ENVIADA</p><h2 id="journey-title">O ABISMO CHAMA.</h2><p>{started.heroClass} · {started.gender} · ATO {started.act}</p><p className="journey-note">Prévia de integração: o callback recebeu sua escolha.<br/>A aventura será iniciada pelo seu projeto Phaser.</p><button autoFocus className="metal-button" onClick={() => setStarted(null)}><ArrowLeft size={18}/> VOLTAR AO ALTAR</button></div>}</>;
}
