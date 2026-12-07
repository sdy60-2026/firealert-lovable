import { describe, it, expect } from 'vitest';
import { getMeasurements, scenarios, stations } from '@/lib/firealert';
describe('FireAlert simulation rules', () => {
  it('uses 28°C, 48% humidity and no smoke for normal conditions', () => {
    expect(getMeasurements('normal')).toEqual({ temperature: 28, humidity: 48, smoke: false });
  });
  it('uses 39°C, 19% humidity and smoke for an unconfirmed wildfire alert', () => {
    expect(getMeasurements('possible')).toEqual({ temperature: 39, humidity: 19, smoke: true });
    expect(scenarios.possible.tone).toBe('warning');
  });
  it('keeps the fictional official emergency distinct from sensor alerts', () => {
    expect(scenarios.official.tone).toBe('danger');
    expect(scenarios.official.tone).not.toBe(scenarios.possible.tone);
  });
  it('provides exactly three simulated stations near Chania', () => {
    expect(stations).toHaveLength(3);
    for (const station of stations) { expect(station.lat).toBeGreaterThan(35.4); expect(station.lat).toBeLessThan(35.6); }
  });
});
import { phoneSafety } from '@/lib/firealert';
describe('Phone screens content', () => {
  it('uses the Figma wording for the possible-fire home screen', () => {
    expect(scenarios.possible.alertTitle).toBe('Πιθανός κίνδυνος πυρκαγιάς');
    expect(scenarios.possible.area).toBe('Ένδειξη καπνού στα Περιβόλια');
    expect(scenarios.possible.confirmation).toBe('Μη επιβεβαιωμένο συμβάν');
  });
  it('lists the five safety instructions', () => { expect(phoneSafety).toHaveLength(5); });
});
