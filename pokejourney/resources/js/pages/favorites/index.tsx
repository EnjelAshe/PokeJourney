import Pokeball from '@/components/pokeball';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

type Favorite = {
    id: number;
    pokemon_id: number;
    pokemon_name: string;
    note: string | null;
    status: 'available' | 'removed' | 'unknown';
    current_name: string | null;
};
type Message = { type: 'success' | 'error'; text: string };

function Tip({ text, children }: { text: string; children: React.ReactNode }) {
    return (
        <div className="group relative inline-block">
            {children}
            <span
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-800 opacity-0 shadow-lg transition duration-200 group-hover:opacity-100"
            >
                {text}
            </span>
        </div>
    );
}

export default function FavoritesIndex({ favorites }: { favorites: Favorite[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [noteText, setNoteText] = useState('');
    const [message, setMessage] = useState<Message | null>(null);

    const image = (id: number) =>
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    const startEdit = (f: Favorite) => {
        setEditingId(f.id);
        setNoteText(f.note ?? '');
        setMessage(null);
    };

    const saveNote = (f: Favorite) => {
        router.put(`/favorites/${f.id}`, { note: noteText }, {
            preserveScroll: true,
            onSuccess: () => {
                setEditingId(null);
                setMessage({ type: 'success', text: 'Note saved.' });
            },
            onError: (errors) =>
                setMessage({
                    type: 'error',
                    text: String(Object.values(errors)[0] ?? 'Could not save the note.'),
                }),
        });
    };

    const remove = (f: Favorite) => {
        if (confirm(`Remove ${f.pokemon_name} from favorites?`)) {
            router.delete(`/favorites/${f.id}`, {
                preserveScroll: true,
                onSuccess: () => setMessage({ type: 'success', text: `${f.pokemon_name} removed.` }),
            });
        }
    };

    return (
        <>
            <Head title="My Favorites">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <style>{`
                button:not(:disabled), a[href] { cursor: pointer; }
                @keyframes pk-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
                @keyframes pk-spin { to { transform: rotate(360deg); } }
                .pk-float { animation: pk-float 3s ease-in-out infinite; }
                .pk-spin { animation: pk-spin 6s linear infinite; }
                .pk-card:hover .pk-art { transform: scale(1.12) rotate(-3deg); }
            `}</style>

            <div
                className="relative overflow-hidden"
                style={{ background: '#0b1020', color: '#e5e7eb', minHeight: '100vh', fontFamily: 'Fredoka, sans-serif' }}
            >
                <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: '#f472b6' }} />
                <div className="pointer-events-none absolute -right-24 top-96 h-80 w-80 rounded-full opacity-20 blur-3xl" style={{ background: '#60a5fa' }} />

                <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16">
                    {/* Top bar */}
                    <div
                        className="sticky top-0 z-30 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-full px-3 py-2 backdrop-blur"
                        style={{ background: 'rgba(17,24,39,0.85)', border: '2px solid #1f2937' }}
                    >
                        <Tip text="Go back to the journey page">
                            <a
                                href="/journey"
                                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2 font-bold text-slate-900 transition duration-200 hover:-translate-x-1 hover:scale-105 active:scale-95"
                                style={{ boxShadow: '0 4px 0 #0369a1' }}
                            >
                                <span aria-hidden="true">&larr;</span> Back to journey
                            </a>
                        </Tip>
                        <div className="flex items-center gap-2">
                            <a href="/dashboard" className="rounded-full px-3 py-1 text-sm underline">Dashboard</a>
                            <button
                                onClick={() => router.post('/logout')}
                                className="rounded-full border-2 border-slate-500 px-4 py-1 text-sm transition hover:scale-105 hover:border-white"
                            >
                                Log out
                            </button>
                        </div>
                    </div>

                    {/* Title */}
                    <header className="py-10 text-center">
                        <div className="pk-float mb-3 flex justify-center">
                            <Pokeball size={56} spin />
                        </div>
                        <h1 className="text-4xl font-bold md:text-5xl">My Favorites</h1>
                        <p className="mt-3 inline-block rounded-full bg-pink-400/20 px-4 py-1 text-sm font-semibold text-pink-300">
                            {favorites.length} {favorites.length === 1 ? 'Pokemon' : 'Pokemon'} on your team wishlist
                        </p>
                    </header>

                    {message && (
                        <p
                            className="mx-auto mb-6 max-w-md rounded-full border-2 px-4 py-2 text-center text-sm font-semibold"
                            style={{
                                color: message.type === 'success' ? '#86efac' : '#fca5a5',
                                borderColor: message.type === 'success' ? '#86efac' : '#fca5a5',
                                background: 'rgba(17,24,39,0.9)',
                            }}
                        >
                            {message.text}
                        </p>
                    )}

                    {/* Empty state */}
                    {favorites.length === 0 && (
                        <div
                            className="mx-auto max-w-md rounded-[2.5rem] p-10 text-center"
                            style={{ background: 'rgba(255,255,255,0.05)', border: '3px dashed #475569' }}
                        >
                            <div className="mb-4 flex justify-center">
                                <Pokeball size={48} />
                            </div>
                            <p className="mb-5 text-lg">No favorites yet. Your team wishlist is empty.</p>
                            <a
                                href="/journey"
                                className="inline-block rounded-full bg-pink-400 px-6 py-2 font-bold text-slate-900 transition hover:scale-105"
                                style={{ boxShadow: '0 4px 0 #be185d' }}
                            >
                                Find Pokemon
                            </a>
                        </div>
                    )}

                    {/* Cards */}
                    <div className="grid gap-6 md:grid-cols-2">
                        {favorites.map((f) => (
                            <div
                                key={f.id}
                                className="pk-card rounded-[2rem] p-5 transition duration-200 hover:-translate-y-1 hover:shadow-2xl"
                                style={{
                                    background: 'linear-gradient(160deg, rgba(244,114,182,0.18), rgba(96,165,250,0.12))',
                                    border: '3px solid rgba(244,114,182,0.45)',
                                }}
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
                                        style={{ background: 'rgba(255,255,255,0.1)', border: '3px solid rgba(255,255,255,0.25)' }}
                                    >
                                        <img
                                            src={image(f.pokemon_id)}
                                            alt={f.pokemon_name}
                                            loading="lazy"
                                            className={`pk-art h-24 w-24 transition duration-300 ${f.status === 'removed' ? 'opacity-40 grayscale' : ''}`}
                                        />
                                    </div>
                                    <div>
                                        <p className="text-xs opacity-60">#{String(f.pokemon_id).padStart(3, '0')}</p>
                                        <p className="text-2xl font-bold capitalize">{f.pokemon_name}</p>
                                    </div>
                                </div>

                                {f.status === 'removed' && (
                                    <p className="mt-3 rounded-2xl bg-amber-400/15 px-4 py-2 text-sm text-amber-300">
                                        This Pokemon is no longer available in the API. You can still keep or remove it.
                                    </p>
                                )}
                                {f.status === 'available' && f.current_name && f.current_name !== f.pokemon_name && (
                                    <p className="mt-3 rounded-2xl bg-amber-400/15 px-4 py-2 text-sm text-amber-300">
                                        Now listed as "{f.current_name}" in the API.
                                    </p>
                                )}

                                {editingId === f.id ? (
                                    <div className="mt-4">
                                        <textarea
                                            value={noteText}
                                            onChange={(e) => setNoteText(e.target.value)}
                                            maxLength={500}
                                            rows={3}
                                            placeholder="Write a note about this Pokemon..."
                                            className="w-full rounded-2xl border-2 border-pink-300/60 bg-slate-900/70 p-3 text-white outline-none focus:border-pink-300"
                                        />
                                        <p className="mt-1 text-right text-xs opacity-60">{noteText.length}/500</p>
                                        <div className="mt-2 flex gap-2">
                                            <Tip text="Save your note">
                                                <button
                                                    onClick={() => saveNote(f)}
                                                    className="rounded-full bg-emerald-400 px-5 py-2 text-sm font-bold text-slate-900 transition hover:scale-105 active:scale-95"
                                                    style={{ boxShadow: '0 4px 0 #047857' }}
                                                >
                                                    Save
                                                </button>
                                            </Tip>
                                            <Tip text="Discard changes">
                                                <button
                                                    onClick={() => setEditingId(null)}
                                                    className="rounded-full border-2 border-slate-400 px-5 py-2 text-sm font-semibold transition hover:scale-105 active:scale-95"
                                                >
                                                    Cancel
                                                </button>
                                            </Tip>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="mt-4">
                                        {/* Speech bubble note */}
                                        <div className="relative rounded-3xl bg-white/90 px-4 py-3 text-sm text-slate-800">
                                            <span
                                                className="absolute -top-2 left-8 h-4 w-4 rotate-45 bg-white/90"
                                                aria-hidden="true"
                                            />
                                            {f.note ? f.note : <span className="italic opacity-60">No note yet.</span>}
                                        </div>
                                        <div className="mt-3 flex gap-2">
                                            <Tip text="Write or change your note">
                                                <button
                                                    onClick={() => startEdit(f)}
                                                    className="rounded-full bg-sky-400 px-5 py-2 text-sm font-bold text-slate-900 transition hover:scale-105 active:scale-95"
                                                    style={{ boxShadow: '0 4px 0 #0369a1' }}
                                                >
                                                    Edit note
                                                </button>
                                            </Tip>
                                            <Tip text="Remove from favorites">
                                                <button
                                                    onClick={() => remove(f)}
                                                    className="rounded-full bg-rose-400 px-5 py-2 text-sm font-bold text-slate-900 transition hover:scale-105 active:scale-95"
                                                    style={{ boxShadow: '0 4px 0 #be123c' }}
                                                >
                                                    Remove
                                                </button>
                                            </Tip>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}