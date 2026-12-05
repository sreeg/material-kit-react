export function decodeHtml(html) {
  const areaElement = document.createElement('textarea');
  areaElement.innerHTML = html || '';
  const decoded = areaElement.value.trim();

  // Device endpoints can briefly return an empty or truncated response. Keep
  // callers from crashing during JSON.parse; use neutral values for controls.
  try {
    JSON.parse(decoded);
    return decoded;
  } catch (error) {
    return JSON.stringify({
      '1': { power: 'OFF', speed: 0, curtain: 'OFF' },
      '2': { power: 'OFF', speed: 0, curtain: 'OFF' },
      '3': { power: 'OFF', speed: 0, curtain: 'OFF' },
      '4': { power: 'OFF', speed: 0, curtain: 'OFF' },
      '5': { power: 'OFF', speed: 0, curtain: 'OFF' },
      '6': { power: 'OFF', speed: 0, curtain: 'OFF' },
      '7': { power: 'OFF', speed: 0, curtain: 'OFF' },
      '8': { power: 'OFF', speed: 0, curtain: 'OFF' },
      contact: false,
      temperature: '--',
      humidity: '--',
      state: 'OFF',
      selected: '',
      available: []
    });
  }
}
