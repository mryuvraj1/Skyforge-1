'use client';
import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { Bot, Code2, Download, History, Import, LayoutGrid, Palette, Save, Share2, Sparkles, Upload } from 'lucide-react';
import Card from './Card';
import CopyButton from './CopyButton';

const Monaco = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => <textarea className="input min-h-72 font-mono" defaultValue="// Loading editor..." />
});

const defaultTheme = {
  themeName: 'GTX Dark',
  primaryColor: '#00ffa6',
  accentColor: '#ff3b3b',
  background: '#070707',
  gradient: 'linear-gradient(135deg, rgba(0,255,166,.25), rgba(255,59,59,.12))',
  backgroundImage: '',
  backgroundVideo: '',
  sidebarStyle: 'glass',
  navbarStyle: 'floating',
  cardStyle: 'glass',
  cardRadius: '20px',
  glassIntensity: 72,
  blur: 18,
  font: 'Inter',
  mode: 'dark',
  animations: true,
  customTailwindClasses: 'shadow-[0_0_35px_rgba(0,255,166,.18)]',
  customHtml: '<section class="gtx-widget"><h2>Custom Widget</h2><p>Paste safe HTML here.</p></section>',
  customCss: '.gtx-widget{padding:24px;border:1px solid #00ffa6;border-radius:16px}',
  customJs: 'console.log("GTX sandbox preview");',
  headCode: '<meta name="theme-color" content="#00ffa6" />',
  bodyCode: '<div id="gtx-custom-root"></div>',
  pageCode: {
    dashboard: { html: '', css: '', js: '' },
    marketplace: { html: '', css: '', js: '' }
  }
};

const snippets = {
  html: '<div class="rounded-2xl border border-emerald-400/30 p-6">Premium GTX card</div>',
  css: '.premium-glow{box-shadow:0 0 40px rgba(0,255,166,.24)}',
  js: 'document.documentElement.dataset.gtxTheme = "custom";',
  tailwind: '<button class="rounded-xl bg-emerald-400 px-4 py-3 font-black text-black">Deploy</button>',
  server: 'java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar server.jar nogui'
};

function sanitizeHtml(input) {
  return String(input || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '');
}

export default function ThemeStudio() {
  const [theme, setTheme] = useState(defaultTheme);
  const [tab, setTab] = useState('visual');
  const [codeMode, setCodeMode] = useState('json');
  const [history, setHistory] = useState([{ id: 1, name: 'Initial backup', theme: defaultTheme, at: new Date().toLocaleString() }]);
  const [copiedImport, setCopiedImport] = useState('');

  const themeJson = useMemo(() => JSON.stringify(theme, null, 2), [theme]);
  const previewStyle = {
    '--primary': theme.primaryColor,
    '--accent': theme.accentColor,
    '--panel-radius': theme.cardRadius,
    fontFamily: theme.font,
    background: theme.backgroundImage ? `${theme.gradient}, url(${theme.backgroundImage}) center/cover` : theme.gradient
  };

  function patch(key, value) {
    setTheme((prev) => ({ ...prev, [key]: value }));
  }

  function savePreset() {
    setHistory((prev) => [{ id: Date.now(), name: `${theme.themeName} backup`, theme, at: new Date().toLocaleString() }, ...prev]);
  }

  function importJson() {
    try {
      const next = JSON.parse(copiedImport);
      setHistory((prev) => [{ id: Date.now(), name: 'Before import backup', theme, at: new Date().toLocaleString() }, ...prev]);
      setTheme({ ...defaultTheme, ...next });
    } catch {
      alert('Invalid theme JSON');
    }
  }

  function codeValue() {
    if (codeMode === 'json') return themeJson;
    if (codeMode === 'html') return theme.customHtml;
    if (codeMode === 'css') return theme.customCss;
    if (codeMode === 'js') return theme.customJs;
    return theme.customTailwindClasses;
  }

  function setCodeValue(value) {
    if (codeMode === 'json') {
      try { setTheme({ ...defaultTheme, ...JSON.parse(value) }); } catch {}
      return;
    }
    const map = { html: 'customHtml', css: 'customCss', js: 'customJs', tailwind: 'customTailwindClasses' };
    patch(map[codeMode], value);
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-5 xl:grid-cols-[.78fr_1.22fr]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-[var(--primary)]">Visual Theme Builder</p><h2 className="text-2xl font-black">Live Theme Controller</h2></div>
            <CopyButton value={themeJson} label="Copy JSON" />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {['visual', 'code', 'marketplace', 'history', 'ai'].map((item) => <button key={item} onClick={() => setTab(item)} className={tab === item ? 'btn-primary' : 'btn-ghost'}>{item}</button>)}
          </div>

          {tab === 'visual' && (
            <div className="mt-5 grid gap-4">
              <label className="text-sm text-white/60">Theme name<input className="input mt-2" value={theme.themeName} onChange={(e) => patch('themeName', e.target.value)} /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm text-white/60">Primary<input className="input mt-2 h-12" type="color" value={theme.primaryColor} onChange={(e) => patch('primaryColor', e.target.value)} /></label>
                <label className="text-sm text-white/60">Accent<input className="input mt-2 h-12" type="color" value={theme.accentColor} onChange={(e) => patch('accentColor', e.target.value)} /></label>
              </div>
              <label className="text-sm text-white/60">Gradient<input className="input mt-2" value={theme.gradient} onChange={(e) => patch('gradient', e.target.value)} /></label>
              <label className="text-sm text-white/60">Background image URL<input className="input mt-2" value={theme.backgroundImage} onChange={(e) => patch('backgroundImage', e.target.value)} placeholder="https://..." /></label>
              <label className="text-sm text-white/60">Background video URL<input className="input mt-2" value={theme.backgroundVideo} onChange={(e) => patch('backgroundVideo', e.target.value)} placeholder="https://..." /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm text-white/60">Sidebar<select className="input mt-2" value={theme.sidebarStyle} onChange={(e) => patch('sidebarStyle', e.target.value)}><option>glass</option><option>solid</option><option>floating</option><option>minimal</option></select></label>
                <label className="text-sm text-white/60">Cards<select className="input mt-2" value={theme.cardStyle} onChange={(e) => patch('cardStyle', e.target.value)}><option>glass</option><option>solid</option><option>outlined</option><option>flat</option></select></label>
              </div>
              <label className="text-sm text-white/60">Border radius {theme.cardRadius}<input className="mt-2 w-full accent-[var(--primary)]" type="range" min="0" max="36" value={parseInt(theme.cardRadius)} onChange={(e) => patch('cardRadius', `${e.target.value}px`)} /></label>
              <label className="text-sm text-white/60">Glass intensity {theme.glassIntensity}%<input className="mt-2 w-full accent-[var(--primary)]" type="range" min="0" max="100" value={theme.glassIntensity} onChange={(e) => patch('glassIntensity', Number(e.target.value))} /></label>
              <label className="text-sm text-white/60">Font<select className="input mt-2" value={theme.font} onChange={(e) => patch('font', e.target.value)}><option>Inter</option><option>Outfit</option><option>Montserrat</option><option>JetBrains Mono</option><option>system-ui</option></select></label>
              <label className="flex items-center gap-3 text-white/70"><input type="checkbox" checked={theme.animations} onChange={(e) => patch('animations', e.target.checked)} /> Animations enabled</label>
              <div className="flex flex-wrap gap-2"><button className="btn-primary" onClick={savePreset}><Save className="inline" size={16} /> Save Preset</button><CopyButton value={themeJson} label="Export" /><button className="btn-ghost" onClick={importJson}><Import className="inline" size={16} /> Import</button></div>
              <textarea className="input min-h-32 font-mono text-sm" placeholder="Paste theme JSON to import" value={copiedImport} onChange={(e) => setCopiedImport(e.target.value)} />
            </div>
          )}

          {tab === 'code' && (
            <div className="mt-5">
              <div className="mb-3 flex flex-wrap gap-2">{['json', 'html', 'css', 'js', 'tailwind'].map((item) => <button key={item} onClick={() => setCodeMode(item)} className={codeMode === item ? 'btn-primary' : 'btn-ghost'}>{item}</button>)}</div>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <Monaco height="460px" theme="vs-dark" language={codeMode === 'json' ? 'json' : codeMode === 'tailwind' ? 'html' : codeMode} value={codeValue()} onChange={(v) => setCodeValue(v || '')} options={{ minimap: { enabled: false }, fontSize: 14, wordWrap: 'on', automaticLayout: true }} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2"><CopyButton value={codeValue()} label={`Copy ${codeMode}`} /><button className="btn-ghost" onClick={savePreset}><History className="inline" size={16} /> Backup</button></div>
            </div>
          )}

          {tab === 'marketplace' && <ThemeMarketplace />}
          {tab === 'history' && <VersionHistory history={history} restore={(item) => setTheme(item.theme)} />}
          {tab === 'ai' && <AiPanel setTheme={setTheme} />}
        </Card>

        <Card className="min-h-[760px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-[var(--primary)]">Realtime Preview</p><h2 className="text-2xl font-black">{theme.themeName}</h2></div>
            <div className="flex gap-2"><button className="btn-ghost"><Upload className="inline" size={16} /> Share</button><button className="btn-primary"><Download className="inline" size={16} /> Install</button></div>
          </div>
          <div className="mt-5 overflow-hidden rounded-3xl border border-white/10 p-5" style={previewStyle}>
            {theme.backgroundVideo && <video className="mb-4 max-h-48 w-full rounded-2xl object-cover opacity-60" src={theme.backgroundVideo} muted loop autoPlay />}
            <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
              <aside className="rounded-[var(--panel-radius)] border border-white/10 bg-black/35 p-4 backdrop-blur-xl">
                <div className="mb-5 text-xl font-black" style={{ color: theme.primaryColor }}>GTXNodes</div>
                {['Overview', 'Servers', 'Marketplace', 'Billing', 'Theme'].map((x) => <div key={x} className="mb-2 rounded-xl px-3 py-2 text-white/70" style={{ background: x === 'Theme' ? `${theme.primaryColor}22` : 'rgba(255,255,255,.05)' }}>{x}</div>)}
              </aside>
              <section className="grid gap-4">
                <div className="rounded-[var(--panel-radius)] border border-white/10 bg-black/30 p-5 backdrop-blur-xl">
                  <p style={{ color: theme.primaryColor }}>Premium Cloud Preview</p>
                  <h3 className="mt-2 text-4xl font-black">Build without editing core files</h3>
                  <p className="mt-2 text-white/60">Live colors, glass, gradients, HTML, CSS, JS, layouts, widgets and imports.</p>
                  <button className="mt-5 rounded-xl px-4 py-3 font-black text-black" style={{ background: theme.primaryColor }}>Deploy Theme</button>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {['Revenue', 'Servers', 'Uptime'].map((x) => <div key={x} className="rounded-[var(--panel-radius)] border border-white/10 bg-black/30 p-4 backdrop-blur-xl"><p className="text-white/50">{x}</p><p className="mt-2 text-3xl font-black" style={{ color: theme.primaryColor }}>{x === 'Uptime' ? '99.99%' : x === 'Servers' ? '342' : '$8.4k'}</p></div>)}
                </div>
                <div className="rounded-[var(--panel-radius)] border border-white/10 bg-black/35 p-5">
                  <style>{theme.customCss}</style>
                  <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(theme.customHtml) }} />
                </div>
                <iframe title="Sandbox JS Preview" sandbox="allow-scripts" className="h-28 w-full rounded-2xl border border-white/10 bg-black" srcDoc={`<body style="background:#050505;color:#00ffa6;font-family:monospace"><pre>Sandboxed custom JS preview</pre><script>${theme.customJs}</script></body>`} />
              </section>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black">One-click Copy Library</h2><p className="text-white/50">Copy HTML, CSS, JS, Tailwind components, embed codes and server configs.</p></div><Sparkles className="text-[var(--primary)]" /></div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {Object.entries(snippets).map(([key, value]) => <div key={key} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="mb-3 flex items-center justify-between"><b className="uppercase">{key}</b><CopyButton value={value} label="Copy" /></div><pre className="max-h-32 overflow-auto text-xs text-white/55">{value}</pre></div>)}
        </div>
      </Card>
    </div>
  );
}

function ThemeMarketplace() {
  const themes = [
    ['Cyber Neon', 'Verified creator', '$9', 4.9],
    ['Arctic Glass', 'GTX Official', 'Free', 4.8],
    ['Obsidian Pro', 'Verified creator', '$14', 4.7]
  ];
  return <div className="mt-5 grid gap-3">{themes.map(([name, creator, price, rating]) => <div key={name} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="flex items-center justify-between"><div><b>{name}</b><p className="text-sm text-white/50">{creator} - ★ {rating}</p></div><button className="btn-primary">{price === 'Free' ? 'Install' : `Buy ${price}`}</button></div></div>)}</div>;
}

function VersionHistory({ history, restore }) {
  return <div className="mt-5 grid gap-3">{history.map((item) => <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="flex items-center justify-between"><div><b>{item.name}</b><p className="text-sm text-white/50">{item.at}</p></div><button className="btn-ghost" onClick={() => restore(item)}>Rollback</button></div></div>)}</div>;
}

function AiPanel({ setTheme }) {
  function generate() {
    setTheme((theme) => ({ ...theme, themeName: 'AI Emerald Nebula', primaryColor: '#34d399', accentColor: '#8b5cf6', gradient: 'linear-gradient(135deg, rgba(52,211,153,.25), rgba(139,92,246,.18))', cardRadius: '24px' }));
  }
  return <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-5"><Bot className="text-[var(--primary)]" /><h3 className="mt-3 text-xl font-black">AI Theme Generator</h3><p className="mt-2 text-white/55">Generate palettes, page layouts and component styles from prompts. Hook this to OPENAI_API_KEY in production.</p><textarea className="input mt-4 min-h-28" placeholder="Prompt: cyberpunk Minecraft cloud panel with emerald accents..." /><button className="btn-primary mt-3" onClick={generate}><Sparkles className="inline" size={16} /> Generate Demo Theme</button></div>;
}
