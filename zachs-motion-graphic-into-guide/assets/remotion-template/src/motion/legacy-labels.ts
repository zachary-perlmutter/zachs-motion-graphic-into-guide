// Long-label fixtures for the six intro scenes. Coordinates match Intro.tsx.
import {chipWidth, fittedFont, listRows, listWidth, roadStops, stepRows} from '../layout';

const ink = '#0b0b0b';

function text(x: number, y: number, size: number, body: string, anchor = 'start') {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" fill="${ink}" text-anchor="${anchor}">${body}</text>`;
}

export function legacyScenes(long: string): {type: string; svg: string}[] {
  const chip = chipWidth(long);
  const listRow = listRows(1)[0];
  const listW = listWidth(long);
  const step = stepRows(1)[0];
  const stops = roadStops(1);
  const stop = stops[0];
  const stopRoom = stop.anchor === 'middle'
    ? Math.min(stop.labelX - 20, 1560 - stop.labelX) * 2
    : stop.anchor === 'end' ? stop.labelX - 20 : 1560 - stop.labelX;
  const barX = 200;
  const scenes = [
    {
      type: 'bigNumber',
      body: `<rect x="140" y="590" width="${chip}" height="110" rx="24" fill="#fff" stroke="#6b6b6b" stroke-width="3"/>${text(140 + chip / 2, 662, 46, long, 'middle')}`,
    },
    {
      type: 'bigStat',
      body: text(620, 380, fittedFont(long, 96, 940), long),
    },
    {
      type: 'roadmap',
      body: `<circle cx="${stop.x}" cy="${stop.y}" r="30" fill="#fff" stroke="#6b6b6b" stroke-width="4"/>${text(stop.labelX, stop.labelY, fittedFont(long, 44, stopRoom), long, stop.anchor)}`,
    },
    {
      type: 'bars',
      body: `<path d="M${barX} 760 V640 H${barX + 200} V760 Z" fill="#e2e2e2"/>${text(barX + 100, 610, fittedFont(long, 58, Math.min(barX + 100 - 16, 1584 - (barX + 100)) * 2), long, 'middle')}`,
    },
    {
      type: 'list',
      body: `<rect x="100" y="${listRow.y}" width="${listW}" height="${listRow.h}" rx="28" fill="#fff" stroke="#6b6b6b" stroke-width="3"/><circle cx="165" cy="${listRow.cy}" r="${listRow.r}" fill="#0a5cd8"/>${text(205, listRow.textY, fittedFont(long, listRow.font, listW - 150), long)}`,
    },
    {
      type: 'steps',
      body: `<circle cx="150" cy="${step.cy}" r="${step.r}" fill="#0a5cd8"/>${text(150, step.numY, step.font, '1', 'middle')}${text(235, step.labelY, fittedFont(long, step.labelFont, 1320), long)}`,
    },
  ];
  return scenes.map((scene) => ({
    type: scene.type,
    svg: `<svg viewBox="0 0 1600 900">${scene.body}</svg>`,
  }));
}
