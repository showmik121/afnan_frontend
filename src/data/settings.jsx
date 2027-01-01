import { apiUrl } from './apiUrl.js';
import { createContext, useContext, useEffect, useState } from 'react';
import { COMPANY, ABOUT, FOUNDER, JOURNEY, CERTS } from './products.js';

// "[Phone number]" style placeholders count as empty, so the site hides them.
const real = (v) => (typeof v !== 'string' || /^\[.*\]$/.test(v) ? '' : v);
const company = (values) => Object.fromEntries(['phone', 'whatsapp', 'email', 'hours', 'address'].map((k) => [k, real(values[k])]));

export const DEFAULTS = { company: company(COMPANY), about: ABOUT, founder: FOUNDER, journey: JOURNEY, certs: CERTS };

// Same idea as the catalogue: bundled details at once, database ones when they arrive.
const Settings = createContext(DEFAULTS);
export const useSettings = () => useContext(Settings);

export function SettingsProvider({ children }) {
  const [state, setState] = useState(DEFAULTS);

  useEffect(() => {
    let active = true;
    fetch(apiUrl('/api/settings'))
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then(({ settings }) => {
        if (active) setState({ ...DEFAULTS, ...settings, company: company({ ...DEFAULTS.company, ...settings.company }) });
      })
      .catch(() => {}); // keep the bundled details
    return () => { active = false; };
  }, []);

  return <Settings.Provider value={state}>{children}</Settings.Provider>;
}
