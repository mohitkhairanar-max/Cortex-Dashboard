import { describe, expect, it } from 'vitest';

import { filterRows, sortRows, toCsv } from '../lib/utils';
import { screenInventory } from '../mocks/screenInventory';

const modelRows = [
  { name: 'Atlas Core', status: 'Healthy', latencyMs: 128 },
  { name: 'Beacon Risk', status: 'Review', latencyMs: 214 },
  { name: 'Cirrus Vision', status: 'Healthy', latencyMs: 92 },
];

describe('table utilities', () => {
  it('sorts rows without mutating the source collection', () => {
    const sorted = sortRows(modelRows, 'latencyMs', 'asc');

    expect(sorted.map((row) => row.latencyMs)).toEqual([92, 128, 214]);
    expect(modelRows.map((row) => row.latencyMs)).toEqual([128, 214, 92]);
  });

  it('filters selected fields case-insensitively', () => {
    expect(filterRows(modelRows, 'beacon', ['name', 'status'])).toEqual([modelRows[1]]);
    expect(filterRows(modelRows, 'HEALTHY', ['name', 'status'])).toHaveLength(2);
  });

  it('creates a spreadsheet-safe CSV string with escaped values', () => {
    const csv = toCsv([
      { model: 'Atlas, "Core"', owner: 'Demo team', note: 'Line one\nLine two' },
    ]);

    expect(csv.split(/\r?\n/, 1)[0]).toBe('model,owner,note');
    expect(csv).toContain('"Atlas, ""Core"""');
    expect(csv).toContain('"Line one\nLine two"');
  });
});

describe('screen inventory', () => {
  it('documents at least 90 unique, implemented screens and states', () => {
    expect(screenInventory).toHaveLength(90);
    expect(new Set(screenInventory.map(({ id }) => id)).size).toBe(
      screenInventory.length,
    );

    for (const screenDefinition of screenInventory) {
      expect(screenDefinition.id).toBeTruthy();
      expect(screenDefinition.group).toBeTruthy();
      expect(screenDefinition.name).toBeTruthy();
      expect(screenDefinition.route).toBeTruthy();
      expect(screenDefinition.status).toBe('implemented');
    }
  });
});
