const AmbientMist = () => (
  <div
    className="pointer-events-none fixed top-0 left-0 -z-10 h-screen w-screen overflow-hidden"
    aria-hidden
  >
    <div
      className="absolute -top-[10%] -left-[10%] h-[60vw] w-[60vw] rounded-full opacity-50 blur-[100px] motion-safe:animate-[float_20s_ease-in-out_infinite_alternate]"
      style={{ background: 'rgba(143, 214, 201, 0.3)' }}
    />
    <div
      className="absolute -right-[10%] -bottom-[20%] h-[70vw] w-[70vw] rounded-full opacity-50 blur-[100px] motion-safe:animate-[float_25s_ease-in-out_infinite_alternate]"
      style={{
        background: 'rgba(91, 164, 230, 0.2)',
        animationDelay: '-5s',
      }}
    />
  </div>
);

export default AmbientMist;
