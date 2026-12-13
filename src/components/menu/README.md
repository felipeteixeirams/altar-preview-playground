# RitualAltarMenu — integração React + Phaser

A interface não importa Phaser e não inicia uma cena por conta própria. O host recebe a configuração escolhida e controla os ajustes, recordes e pontuação.

```tsx
import { RitualAltarMenu } from './components/menu/RitualAltarMenu';
import type { GameConfig, MenuSettings } from './components/menu/types';

<RitualAltarMenu
  highScore={highScore}
  records={records}
  settings={settings}
  onStartGame={(config: GameConfig) => startYourPhaserScene(config)}
  onUpdateSettings={(next: MenuSettings) => updateYourGameSettings(next)}
/>
```

Copie esta pasta e `src/assets/ritual-chapel.png.asset.json`. Copie também o bloco “Pixel Odyssey” de `src/styles.css` e as fontes Cinzel / Barlow Condensed do head. Dependências: React, lucide-react, @radix-ui/react-dialog. Para usar fora de TanStack, substitua `useHydrated` no menu por um estado inicial falso atualizado em `useEffect` após montagem; ele apenas sinaliza que a prévia está pronta.

- `GameConfig`: `heroClass` GUERREIRO / MAGO / ASSASSINO; `gender` MASCULINO / FEMININO; `act` 1 / 2 / 3.
- `MenuSettings`: volume 0–100, brightness 50–150, screenShake 0–100, touchControls boolean. O host deve fornecer valores nestes intervalos.
- `GameRecord`: name, score, heroClass e act opcionais. Pontuação decrescente sem alterar o array fornecido.
- O espaço `.sprite-slot` tem `data-hero-class` e `data-gender`: substitua `HeroSprite` pelo seu canvas/sprite Phaser. O desenho SVG de demonstração usa coordenadas 64×96.
- Volume e tremor são enviados ao host. Não há áudio ou câmera Phaser nesta prévia; brilho afeta a cena visual, e controles táteis são uma preferência enviada ao host.
- Os mapeamentos de controles exibidos são sugestões de demonstração; alinhe-os aos inputs do seu jogo.
- O cenário é uma ilustração gerada com base na referência; objetos e moldura são SVG/CSS separados. Não é uma reprodução pixel a pixel.
- A prévia não persiste ajustes ou recordes. Não contém dados fictícios de ranking. O painel final confirma o callback, não representa gameplay.
- Retrato usa placas 2×2 para manter áreas de toque; landscape e desktop usam quatro placas horizontais. Efeitos têm pausa e respeitam movimento reduzido.
