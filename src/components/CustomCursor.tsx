import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[100] w-5 h-5 rounded-full bg-primary/60 hidden lg:block transition-transform duration-75"
      style={{ left: pos.x - 10, top: pos.y - 10, boxShadow: "0 0 20px hsl(168 84% 32% / 0.5)" }}
    />
  );
};

export default CustomCursor;
