export default function BackgroundLight() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-white">
      {/* Luz difusa con movimiento */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand/5 rounded-full blur-[120px] animate-nebula" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand/10 rounded-full blur-[100px] animate-nebula" style={{ animationDelay: '-5s' }} />
    </div>
  );
}