import Pokeball from '@/components/pokeball';
import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

type Pokemon = { id: number; name: string; image: string };
type Section = { gen: number; name: string; pokemon: Pokemon[]; fallback: boolean };
type Message = { type: 'success' | 'error'; text: string };
type Stage = 'closed' | 'shaking' | 'revealed';
type Surprise = { p: Pokemon; region: string; accent: string };

const PAGE_SIZE = 24;

const themes: Record<number, { slug: string; tagline: string; story: string; accent: string; bg: string }> = {
    1: {
        slug: 'kanto',
        tagline: 'Where every journey begins',
        story: 'Kanto is the first stop for most trainers. These are the original 151 species, from the starters you choose in Pallet Town to the legends hiding in Cerulean Cave.',
        accent: '#ff6b6b',
        bg: '#2a1220',
    },
    2: {
        slug: 'johto',
        tagline: 'Old traditions, new friends',
        story: 'Johto is a land of ancient towers and quiet forests. Here the Pokedex grows with 100 new species, including the Eevee evolutions Espeon and Umbreon.',
        accent: '#ffb938',
        bg: '#2a2010',
    },
    3: {
        slug: 'hoenn',
        tagline: 'Sea, sky and storms',
        story: 'Hoenn is a tropical region shaped by water and weather. Its 135 species include the dragons and legends that rule the ocean, the land and the sky.',
        accent: '#34d399',
        bg: '#0f2a26',
    },
};

const transitions: Record<number, string> = {
    1: 'With your first badge in your pocket, you board a ship and sail west. A new region appears on the horizon: Johto.',
    2: 'After finishing the Johto league, a long sea route carries you south to the warm coast of Hoenn.',
};

const artwork = (id: number) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

function FavButton({
    isFavorite,
    loggedIn,
    accent,
    onClick,
}: {
    isFavorite: boolean;
    loggedIn: boolean;
    accent: string;
    onClick: () => void;
}) {
    const tip = isFavorite
        ? 'Already in your favorites'
        : loggedIn
          ? 'Click to save to your favorites'
          : 'Log in to save favorites';

    return (
        <div className={`group relative mt-3 inline-block ${isFavorite ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
            <button
                onClick={onClick}
                disabled={isFavorite}
                className="rounded-full px-4 py-1.5 text-sm font-semibold transition duration-200 hover:scale-105 active:scale-95 disabled:pointer-events-none"
                style={
                    isFavorite
                        ? { background: `${accent}33`, border: `2px solid ${accent}`, color: accent }
                        : { background: accent, border: `2px solid ${accent}`, color: '#1a1a2e', boxShadow: `0 4px 0 ${accent}88` }
                }
            >
                {isFavorite ? '\u2713 Favorited' : 'Add to favorites'}
            </button>
            <span
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-800 opacity-0 shadow-lg transition duration-200 group-hover:opacity-100"
            >
                {tip}
            </span>
        </div>
    );
}

export default function Journey({
    sections,
    favoriteIds,
}: {
    sections: Section[];
    favoriteIds: number[];
}) {
    const { auth } = usePage<any>().props;
    const [message, setMessage] = useState<Message | null>(null);
    const [visible, setVisible] = useState<Record<number, number>>({});
    const [stage, setStage] = useState<Stage>('closed');
    const [surprise, setSurprise] = useState<Surprise | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

    const addFavorite = (p: Pokemon) => {
        router.post(
            '/favorites',
            { pokemon_id: p.id, pokemon_name: p.name },
            {
                preserveScroll: true,
                onSuccess: () => setMessage({ type: 'success', text: `${p.name} added to favorites.` }),
                onError: (errors) =>
                    setMessage({
                        type: 'error',
                        text: String(Object.values(errors)[0] ?? 'Something went wrong.'),
                    }),
            },
        );
    };

    const startCatch = () => {
        const pool: Surprise[] = sections.flatMap((s) =>
            s.pokemon.map((p) => ({ p, region: s.name, accent: themes[s.gen].accent })),
        );
        if (pool.length === 0) return;

        const fresh = pool.filter((x) => !favoriteIds.includes(x.p.id));
        const source = fresh.length > 0 ? fresh : pool;
        const pick = source[Math.floor(Math.random() * source.length)];

        setSurprise(pick);
        setStage('shaking');
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setStage('revealed'), 2200);
    };

    const closeCatch = () => {
        if (timer.current) clearTimeout(timer.current);
        setStage('closed');
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeCatch();
        };
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('keydown', onKey);
            if (timer.current) clearTimeout(timer.current);
        };
    }, []);

    const caught = surprise ? favoriteIds.includes(surprise.p.id) : false;

    return (
        <>
            <Head title="A Trainer's Journey">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <style>{`
                button:not(:disabled), a[href] { cursor: pointer; }
                button:disabled { cursor: not-allowed; }
                @keyframes pk-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
                @keyframes pk-spin { to { transform: rotate(360deg); } }
                @keyframes pk-shake {
                    0%, 100% { transform: rotate(0) translateX(0); }
                    15% { transform: rotate(-25deg) translateX(-8px); }
                    30% { transform: rotate(22deg) translateX(8px); }
                    45% { transform: rotate(-18deg) translateX(-5px); }
                    60% { transform: rotate(15deg) translateX(5px); }
                    75% { transform: rotate(-8deg) translateX(-2px); }
                }
                @keyframes pk-pop {
                    0% { transform: scale(0.2) translateY(40px); opacity: 0; }
                    60% { transform: scale(1.15) translateY(-8px); opacity: 1; }
                    100% { transform: scale(1) translateY(0); opacity: 1; }
                }
                @keyframes pk-flash { 0% { opacity: 0.95; } 100% { opacity: 0; } }
                @keyframes pk-fade { from { opacity: 0; } to { opacity: 1; } }
                .pk-float { animation: pk-float 3s ease-in-out infinite; }
                .pk-spin { animation: pk-spin 6s linear infinite; }
                .pk-shake { animation: pk-shake 2s ease-in-out; }
                .pk-pop { animation: pk-pop 0.7s ease-out both; }
                .pk-flash { animation: pk-flash 0.8s ease-out forwards; }
                .pk-fade { animation: pk-fade 0.25s ease-out; }
            `}</style>

            <div
                className="relative overflow-hidden"
                style={{ background: '#0b1020', color: '#e5e7eb', minHeight: '100vh', fontFamily: 'Fredoka, sans-serif' }}
            >
                {/* Soft background bubbles */}
                <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: '#ff6b6b' }} />
                <div className="pointer-events-none absolute -right-24 top-[40rem] h-80 w-80 rounded-full opacity-20 blur-3xl" style={{ background: '#ffb938' }} />
                <div className="pointer-events-none absolute -left-20 top-[90rem] h-72 w-72 rounded-full opacity-20 blur-3xl" style={{ background: '#34d399' }} />

                <div className="relative z-10">
                    {/* Top navigation */}
                    <nav
                        className="sticky top-0 z-30 mx-3 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-full px-4 py-2 backdrop-blur"
                        style={{ background: 'rgba(17,24,39,0.85)', border: '2px solid #1f2937' }}
                    >
                        <div className="flex flex-wrap items-center gap-3">
                            <Pokeball size={26} />
                            {sections.map((s) => (
                                <button
                                    key={s.gen}
                                    onClick={() => goTo(themes[s.gen].slug)}
                                    className="rounded-full px-3 py-1 text-sm font-semibold transition hover:scale-105"
                                    style={{ color: themes[s.gen].accent, background: `${themes[s.gen].accent}22` }}
                                >
                                    {s.name}
                                </button>
                            ))}
                        </div>
                        {auth?.user ? (
                            <div className="flex flex-wrap items-center gap-2 text-sm">
                                <a href="/favorites" className="rounded-full bg-pink-400 px-4 py-1 font-semibold text-slate-900 transition hover:scale-105">
                                    My favorites
                                </a>
                                <a href="/dashboard" className="rounded-full px-3 py-1 underline">Dashboard</a>
                                <button
                                    onClick={() => router.post('/logout')}
                                    className="rounded-full border-2 border-slate-500 px-3 py-1 transition hover:scale-105 hover:border-white"
                                >
                                    Log out
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 text-sm">
                                <a href="/login" className="rounded-full border-2 border-slate-500 px-4 py-1 transition hover:scale-105 hover:border-white">Log in</a>
                                <a href="/register" className="rounded-full bg-pink-400 px-4 py-1 font-semibold text-slate-900 transition hover:scale-105">Register</a>
                            </div>
                        )}
                    </nav>

                    {/* Introduction */}
                    <header className="mx-auto max-w-3xl px-6 py-16 text-center">
                        <div className="pk-float mb-4 flex justify-center">
                            <Pokeball size={72} spin />
                        </div>
                        <h1 className="mb-4 text-4xl font-bold md:text-6xl">A Trainer's Journey</h1>
                        <p className="mb-4 text-lg">
                            Travel through three regions in the order they were discovered, from the first generation to
                            the third. Each chapter introduces the Pokemon of that land.
                        </p>
                        <p className="mb-8 text-sm opacity-80">
                            How to use this page: throw a Pokeball for a surprise, scroll through the chapters, then log
                            in to save your favorite Pokemon and keep a personal note about each one.
                        </p>
                        <button
                            onClick={startCatch}
                            title="Throw a Pokeball and see who appears"
                            className="inline-flex items-center gap-3 rounded-full px-8 py-3 text-lg font-bold transition hover:scale-105 active:scale-95"
                            style={{ background: themes[1].accent, color: '#1a1a2e', boxShadow: `0 6px 0 ${themes[1].accent}88` }}
                        >
                            <Pokeball size={26} />
                            Catch a surprise Pokemon
                        </button>
                        <p className="mt-5 text-sm">
                            <button onClick={() => goTo('kanto')} className="underline opacity-80 transition hover:opacity-100">
                                or start the journey in Kanto
                            </button>
                        </p>
                    </header>

                    {message && (
                        <p
                            className="mx-auto mb-4 max-w-md rounded-full border-2 px-4 py-2 text-center text-sm font-semibold"
                            style={{
                                color: message.type === 'success' ? '#86efac' : '#fca5a5',
                                borderColor: message.type === 'success' ? '#86efac' : '#fca5a5',
                                background: 'rgba(17,24,39,0.9)',
                            }}
                        >
                            {message.text}
                        </p>
                    )}

                    {/* Chapters */}
                    {sections.map((section, index) => {
                        const theme = themes[section.gen];
                        const shown = visible[section.gen] ?? PAGE_SIZE;
                        const list = section.pokemon.slice(0, shown);

                        return (
                            <div key={section.gen}>
                                <section
                                    id={theme.slug}
                                    className="mx-3 scroll-mt-24 rounded-[2.5rem] px-5 py-10 md:mx-6 md:px-8"
                                    style={{ background: theme.bg, border: `3px solid ${theme.accent}66` }}
                                >
                                    <div className="mx-auto max-w-6xl">
                                        <span
                                            className="inline-block rounded-full px-4 py-1 text-sm font-bold uppercase tracking-widest"
                                            style={{ background: theme.accent, color: '#1a1a2e' }}
                                        >
                                            Chapter {index + 1}
                                        </span>
                                        <h2 className="mb-1 mt-3 text-3xl font-bold md:text-4xl">{section.name}</h2>
                                        <p className="mb-3 italic opacity-80">{theme.tagline}</p>
                                        <p className="mb-6 max-w-3xl">{theme.story}</p>

                                        {section.fallback && (
                                            <p className="mb-3 inline-block rounded-full bg-amber-400/20 px-4 py-1 text-sm text-amber-300">
                                                Showing saved data because the API is unavailable.
                                            </p>
                                        )}

                                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
                                            {list.map((p) => {
                                                const isFavorite = favoriteIds.includes(p.id);

                                                return (
                                                    <div
                                                        key={p.id}
                                                        title={`Pokedex number ${p.id}`}
                                                        className="rounded-3xl p-3 text-center transition duration-200 hover:-translate-y-1 hover:shadow-xl"
                                                        style={{
                                                            border: `2px solid ${theme.accent}77`,
                                                            background: 'rgba(255,255,255,0.06)',
                                                        }}
                                                    >
                                                        <p className="text-xs opacity-60">#{String(p.id).padStart(3, '0')}</p>
                                                        <div
                                                            className="mx-auto mt-1 flex h-24 w-24 items-center justify-center rounded-full"
                                                            style={{ background: `${theme.accent}22` }}
                                                        >
                                                            <img
                                                                src={p.image}
                                                                alt={p.name}
                                                                width={96}
                                                                height={96}
                                                                loading="lazy"
                                                                decoding="async"
                                                                className="h-24 w-24"
                                                                style={{ imageRendering: 'pixelated' }}
                                                            />
                                                        </div>
                                                        <p className="mt-1 font-semibold capitalize">{p.name}</p>
                                                        <FavButton
                                                            isFavorite={isFavorite}
                                                            loggedIn={!!auth?.user}
                                                            accent={theme.accent}
                                                            onClick={() => addFavorite(p)}
                                                        />
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="mt-8 text-center">
                                            <p className="mb-2 text-sm opacity-70">
                                                Showing {list.length} of {section.pokemon.length}
                                            </p>
                                            {shown < section.pokemon.length && (
                                                <button
                                                    onClick={() => setVisible({ ...visible, [section.gen]: shown + PAGE_SIZE })}
                                                    className="rounded-full px-6 py-2 font-semibold transition hover:scale-105 active:scale-95"
                                                    style={{ border: `2px solid ${theme.accent}`, color: theme.accent }}
                                                >
                                                    Show more
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                {transitions[section.gen] && (
                                    <div className="px-6 py-12 text-center">
                                        <div className="mb-3 flex justify-center">
                                            <Pokeball size={20} />
                                        </div>
                                        <p className="mx-auto max-w-2xl italic opacity-80">{transitions[section.gen]}</p>
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    <footer className="px-6 py-10 text-center text-sm opacity-60">
                        Data from PokeAPI. Your journey is saved in your favorites.
                    </footer>
                </div>
            </div>

            {/* Catch popup */}
            {stage !== 'closed' && surprise && (
                <div
                    className="pk-fade fixed inset-0 z-50 flex items-center justify-center p-4"
                    style={{ background: 'rgba(5,8,20,0.82)', fontFamily: 'Fredoka, sans-serif' }}
                    onClick={closeCatch}
                >
                    <div
                        className="relative w-full max-w-sm overflow-hidden rounded-[2.5rem] p-8 text-center text-white"
                        style={{
                            background: 'linear-gradient(160deg, #1e293b, #0f172a)',
                            border: `4px solid ${surprise.accent}`,
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {stage === 'shaking' && (
                            <div className="py-6">
                                <div className="pk-shake inline-block">
                                    <Pokeball size={120} />
                                </div>
                                <p className="mt-6 text-lg font-semibold">Something is moving inside...</p>
                            </div>
                        )}

                        {stage === 'revealed' && (
                            <div>
                                <div className="pk-flash pointer-events-none absolute inset-0 bg-white" />
                                <span
                                    className="inline-block rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest"
                                    style={{ background: surprise.accent, color: '#1a1a2e' }}
                                >
                                    A wild Pokemon from {surprise.region}
                                </span>
                                <div
                                    className="pk-pop mx-auto my-4 flex h-48 w-48 items-center justify-center rounded-full"
                                    style={{ background: `${surprise.accent}33` }}
                                >
                                    <img
                                        src={artwork(surprise.p.id)}
                                        alt={surprise.p.name}
                                        className="h-44 w-44 object-contain"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = surprise.p.image;
                                        }}
                                    />
                                </div>
                                <p className="text-xs opacity-60">#{String(surprise.p.id).padStart(3, '0')}</p>
                                <p className="mb-5 text-3xl font-bold capitalize">{surprise.p.name}</p>

                                <div className="flex flex-col items-center gap-3">
                                    {auth?.user ? (
                                        <button
                                            onClick={() => addFavorite(surprise.p)}
                                            disabled={caught}
                                            className="rounded-full px-6 py-2 font-bold transition hover:scale-105 active:scale-95"
                                            style={
                                                caught
                                                    ? { background: `${surprise.accent}33`, border: `2px solid ${surprise.accent}`, color: surprise.accent }
                                                    : { background: surprise.accent, color: '#1a1a2e', boxShadow: `0 4px 0 ${surprise.accent}88` }
                                            }
                                        >
                                            {caught ? '\u2713 Caught!' : 'Catch it (add to favorites)'}
                                        </button>
                                    ) : (
                                        <a
                                            href="/login"
                                            className="rounded-full px-6 py-2 font-bold text-slate-900 transition hover:scale-105"
                                            style={{ background: surprise.accent, boxShadow: `0 4px 0 ${surprise.accent}88` }}
                                        >
                                            Log in to keep it
                                        </a>
                                    )}
                                    <div className="flex flex-wrap justify-center gap-2">
                                        <button
                                            onClick={startCatch}
                                            className="rounded-full border-2 border-slate-400 px-4 py-1.5 text-sm font-semibold transition hover:scale-105 active:scale-95"
                                        >
                                            Try another
                                        </button>
                                        <button
                                            onClick={() => {
                                                closeCatch();
                                                goTo('kanto');
                                            }}
                                            className="rounded-full border-2 border-slate-400 px-4 py-1.5 text-sm font-semibold transition hover:scale-105 active:scale-95"
                                        >
                                            Continue the journey
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}