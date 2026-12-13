import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HeroSelection } from './HeroSelection';
import { MenuPanels } from './MenuPanels';
import { defaultSettings, formatScore, rankRecords } from './types';
afterEach(cleanup);
describe('Altar integration rules', () => {
  it('sends the chosen class, gender and act to the host', () => {
    const onStart = vi.fn();
    render(<HeroSelection onStart={onStart}/>);
    fireEvent.click(screen.getByRole('button', { name: 'ATO III' }));
    fireEvent.click(screen.getByRole('button', { name: 'FEMININO', exact: true }));
    fireEvent.click(screen.getByRole('button', { name: /ASSASSINO/ }));
    fireEvent.click(screen.getByRole('button', { name: 'ENTRAR NO ABISMO' }));
    expect(onStart).toHaveBeenCalledWith({ heroClass: 'ASSASSINO', gender: 'FEMININO', act: 3 });
  });
  it('emits updated settings without overwriting other settings', () => {
    const onChange = vi.fn();
    render(<MenuPanels action="settings" onClose={vi.fn()} onStart={vi.fn()} records={[]} settings={defaultSettings} onChange={onChange}/>);
    fireEvent.change(screen.getByRole('slider', { name: 'VOLUME' }), { target: { value: '25' } });
    expect(onChange).toHaveBeenCalledWith({ ...defaultSettings, volume: 25 });
    fireEvent.click(screen.getByRole('switch', { name: 'Controles táteis' }));
    expect(onChange).toHaveBeenLastCalledWith({ ...defaultSettings, touchControls: false });
  });
  it('sorts records by highest score without mutating host data', () => {
    const records = [{ name: 'A', score: 10 }, { name: 'B', score: 200 }];
    expect(rankRecords(records).map(r => r.score)).toEqual([200, 10]);
    expect(records[0]?.name).toBe('A');
    expect(formatScore(200)).toBe('000200');
  });
});
