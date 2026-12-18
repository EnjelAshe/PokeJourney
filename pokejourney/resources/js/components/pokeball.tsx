export default function Pokeball({ size = 28, spin = false }: { size?: number; spin?: boolean }) {
    return (
        <span
            className={`relative inline-block shrink-0 rounded-full ${spin ? 'pk-spin' : ''}`}
            style={{
                width: size,
                height: size,
                background: 'linear-gradient(#ef4444 0 46%, #1f2937 46% 54%, #ffffff 54% 100%)',
                border: '2px solid #1f2937',
                boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.12)',
            }}
        >
            <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                    width: size * 0.34,
                    height: size * 0.34,
                    background: '#ffffff',
                    border: '2px solid #1f2937',
                }}
            />
        </span>
    );
}