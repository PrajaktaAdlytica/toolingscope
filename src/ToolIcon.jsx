import React from 'react';

const paths = {
  mold: 'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z M8 7h8l1 2v6l-1 2H8l-1-2V9l1-2Z M6 6h.01M18 6h.01M6 18h.01M18 18h.01',
  caliper: 'M8 3v12l-4 4h6l3-3V3 M8 5H4v4h4 M13 5h5v4h-5 M16 3v12l4 4h-3l-4-4 M8 12h5',
  gauge: 'M4.3 18a9 9 0 1 1 15.4 0H4.3Z M12 14l4-5 M7 14h.01 M12 8h.01 M17 14h.01',
  stack: 'm12 3 9 5-9 5-9-5 9-5Z M3 12l9 5 9-5 M3 16l9 5 9-5',
  drawing: 'M4 3h12l4 4v14H4V3Z M16 3v5h4 M8 17l5-7 3 7H8Z',
  wrench: 'M20 7.5a5 5 0 0 1-6.1 4.9l-7.7 7.7a2.1 2.1 0 0 1-3-3l7.7-7.7A5 5 0 0 1 17 3.5l-2.5 2.5.5 2.5 2.5.5L20 6.5v1Z',
  cube: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z M4 7.5l8 4.5 8-4.5 M12 12v9',
  lock: 'M7 11V7a5 5 0 1 1 10 0v4 M5 11h14v10H5Z M12 15v2',
  check: 'M5 4h14v16H5Z M8 12l3 3 5-6',
  download: 'M12 3v12 M8 11l4 4 4-4 M4 15v5h16v-5',
  message: 'M4 5h16v11h-9l-5 4v-4H4Z M7 9h10 M7 12h7',
  play: 'M7 4l13 8-13 8V4Z',
  drill: 'M3 6h13l4 3v4H9l-2 6H3l2-6H3V6Z M20 10h2 M9 9h4 M11 13l-1 3H8',
};

const routes = {
  '/platform':'mold', '/platform/geometry-review':'caliper', '/platform/comparable-jobs':'stack',
  '/platform/quote-builder':'drawing', '/platform/quote-variance':'gauge',
  '/use-cases':'wrench', '/pricing':'gauge', '/demo':'cube', '/demo/buyer-workspace':'stack',
  '/pilot':'check', '/resources/evaluation-scorecard':'check', '/resources/sources':'drawing',
  '/about':'mold', '/trust':'lock', '/privacy':'lock', '/terms':'drawing', '/contact':'message', '/sign-in':'lock'
};
export function iconFor(href='', label=''){
  if (/export|download/i.test(label)) return 'download';
  if (/replay|start the case/i.test(label)) return 'play';
  if (/save|accept|prepare/i.test(label)) return 'check';
  return routes[href.split(/[?#]/)[0]] ?? 'wrench';
}

export default function ToolIcon({name='mold', className=''}) {
  return <svg className={'tool-icon '+className} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[name] ?? paths.mold}/></svg>;
}
