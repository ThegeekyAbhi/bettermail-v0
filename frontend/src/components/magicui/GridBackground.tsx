// A subtle animated SVG grid background for hero sections
export default function GridBackground({ className = "" }: { className?: string }) {
    return (
        <svg
            className={"absolute inset-0 w-full h-full z-0 pointer-events-none " + className}
            width="100%"
            height="100%"
            viewBox="0 0 1000 1000"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ minWidth: "100vw", minHeight: "100vh" }}
        >
            <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" strokeWidth="1" />
                </pattern>
                <radialGradient id="fade" cx="50%" cy="50%" r="80%">
                    <stop offset="0%" stopColor="#2563eb11" />
                    <stop offset="100%" stopColor="#0f172a00" />
                </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" opacity="0.25" />
            <rect width="100%" height="100%" fill="url(#fade)" />
        </svg>
    );
}
