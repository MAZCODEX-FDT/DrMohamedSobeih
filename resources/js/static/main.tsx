import '../../css/app.css';

import { createRoot } from 'react-dom/client';
import { BASE, PageContext, setCurrentPage, withBase } from './inertia-shim';

const pages = import.meta.glob('../pages/public/*.tsx');

// Plain <a href="/en/..."> links inside the site need the Pages base path.
document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    const href = a?.getAttribute('href');
    if (!a || !href || a.target === '_blank' || !href.startsWith('/') || href.startsWith(BASE + '/')) return;
    e.preventDefault();
    window.location.href = withBase(href)!;
});

async function boot() {
    let path = window.location.pathname
        .slice(BASE.length)
        .replace(/index\.html$/, '')
        .replace(/\/$/, '');
    if (!/^\/(ar|en)(\/|$)/.test(path)) {
        const lang = (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'ar';
        window.location.replace(`${BASE}/${lang}`);
        return;
    }
    let res = await fetch(`${BASE}/data${path}.json`);
    if (!res.ok) {
        path = `/${path.split('/')[1]}`;
        res = await fetch(`${BASE}/data${path}.json`);
    }
    // Local asset paths in the snapshot need the Pages base path too.
    const page = JSON.parse(await res.text(), (_k, v) => (typeof v === 'string' && /^\/(images|storage)\//.test(v) ? BASE + v : v));
    setCurrentPage(page);
    document.documentElement.lang = page.props.locale;
    document.documentElement.dir = page.props.locale === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.add('site');

    const mod = (await pages[`../pages/${page.component}.tsx`]()) as { default: React.ComponentType<Record<string, unknown>> };
    const Component = mod.default;
    createRoot(document.getElementById('app')!).render(
        <PageContext.Provider value={page}>
            <Component {...page.props} />
        </PageContext.Provider>,
    );

    if (window.location.hash) {
        setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 900);
    }
}

boot();
