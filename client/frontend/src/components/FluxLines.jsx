import FluxLinesMotion from './FluxLinesMotion.jsx';
import { useEffect, useState } from 'react';

export function FluxLines() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(!query.matches);
    update(); query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);
  if (!enabled) return null;
  return <FluxLinesMotion colors={['#6a46e5','#d9cff7','#e2d3ac']} speed={.2} scale={1.8} turbulence={.48} fluidity={.1} glow={.65} shimmer={.2} opacity={.16} mouseInteraction={false} mouseStrength={0} mouseRadius={.3} clickSwirl={false} intro={false} className="flux-background" aria-hidden="true"/>;
}
