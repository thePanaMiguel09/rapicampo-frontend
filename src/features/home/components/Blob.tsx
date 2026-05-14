interface BlobPros {
  className: string;
}

export default function Blob({ className }: BlobPros) {
  return (
    <div
      className={`absolute rounded-full bg-rc-green opacity-22 blur-[55px] pointer-events-none ${className}`}
    />
  );
}
