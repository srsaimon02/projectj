export default function HomeButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="btn btn-home" onClick={onClick}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.5 11 L12 4 L20.5 11 M6 9.5 V20 H18 V9.5 M10 20 V14.5 H14 V20" />
      </svg>
      Home
    </button>
  );
}
