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
            <Head title="My Favorites" />
            <div className="mx-auto max-w-4xl p-6">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold">My Favorites</h1>
                    <div className="flex items-center gap-4">
                        <a href="/journey" className="underline">Back to journey</a>
                        <button
                            onClick={() => router.post('/logout')}
                            className="rounded border px-3 py-1 text-sm"
                        >
                            Log out
                        </button>
                    </div>
                </div>

                {message && (
                    <p
                        className={`mb-4 rounded border p-2 text-sm ${
                            message.type === 'success' ? 'text-green-700' : 'text-red-600'
                        }`}
                    >
                        {message.text}
                    </p>
                )}

                {favorites.length === 0 && <p>No favorites yet. Add some from the journey page.</p>}

                <div className="grid gap-4 md:grid-cols-2">
                    {favorites.map((f) => (
                        <div key={f.id} className="rounded-lg border p-4">
                            <img
                                src={image(f.pokemon_id)}
                                alt={f.pokemon_name}
                                className={`mx-auto h-24 w-24 ${f.status === 'removed' ? 'opacity-40' : ''}`}
                            />
                            <p className="text-center text-lg capitalize">{f.pokemon_name}</p>

                            {f.status === 'removed' && (
                                <p className="mt-1 text-center text-sm text-amber-600">
                                    This Pokemon is no longer available in the API. You can still keep or remove it.
                                </p>
                            )}
                            {f.status === 'available' && f.current_name && f.current_name !== f.pokemon_name && (
                                <p className="mt-1 text-center text-sm text-amber-600">
                                    Now listed as "{f.current_name}" in the API.
                                </p>
                            )}

                            {editingId === f.id ? (
                                <div className="mt-2">
                                    <textarea
                                        value={noteText}
                                        onChange={(e) => setNoteText(e.target.value)}
                                        className="w-full rounded border p-2"
                                        maxLength={500}
                                    />
                                    <div className="mt-2 flex gap-2">
                                        <button onClick={() => saveNote(f)} className="rounded border px-2 py-1 text-sm">Save</button>
                                        <button onClick={() => setEditingId(null)} className="rounded border px-2 py-1 text-sm">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-2">
                                    <p className="text-sm">{f.note || 'No note yet.'}</p>
                                    <div className="mt-2 flex gap-2">
                                        <button onClick={() => startEdit(f)} className="rounded border px-2 py-1 text-sm">Edit note</button>
                                        <button onClick={() => remove(f)} className="rounded border px-2 py-1 text-sm">Remove</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}