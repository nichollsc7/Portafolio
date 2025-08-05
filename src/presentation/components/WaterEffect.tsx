import React, { useEffect, useRef, useState } from 'react';
import './WaterEffect.css';

interface Zone {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  id: number;
  maxRadius: number;
  speed: number;
}

const WaterEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zones, setZones] = useState<Zone[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const zoneIdRef = useRef(0);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configurar canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Eventos del mouse
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Crear nueva zona con 20% de probabilidad
      if (Math.random() < 0.2) { // 20% de probabilidad
        const newZone: Zone = {
          x: e.clientX,
          y: e.clientY,
          radius: 1,
          opacity: 1,
          id: zoneIdRef.current++,
          maxRadius: 200, // Mucho más grande para más duración
          speed: 0.5 // Mucho más lento
        };
        setZones(prev => [...prev, newZone]);
      }
    };

    // Agregar eventos
    window.addEventListener('mousemove', handleMouseMove);

    // Función de animación
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Dibujar zonas existentes
      zones.forEach(zone => {
        // Actualizar zona muy lentamente
        zone.radius += zone.speed;
        zone.opacity = Math.max(0, 1 - (zone.radius / zone.maxRadius));
        
        // Solo dibujar si aún es visible
        if (zone.opacity > 0.05) {
          ctx.save();
          ctx.globalAlpha = zone.opacity;
          
          // Círculo azul con gradiente suave
          const gradient = ctx.createRadialGradient(
            zone.x, zone.y, 0,
            zone.x, zone.y, zone.radius
          );
          gradient.addColorStop(0, 'rgba(100, 150, 255, 0.8)');
          gradient.addColorStop(0.3, 'rgba(100, 150, 255, 0.5)');
          gradient.addColorStop(0.7, 'rgba(100, 150, 255, 0.2)');
          gradient.addColorStop(1, 'rgba(100, 150, 255, 0)');
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(zone.x, zone.y, zone.radius, 0, Math.PI * 2);
          ctx.fill();
          
          // Borde blanco más sutil
          ctx.strokeStyle = `rgba(255, 255, 255, ${zone.opacity * 0.6})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          
          ctx.restore();
        }
      });

      // Limpiar zonas muertas
      setZones(prev => prev.filter(zone => zone.radius < zone.maxRadius && zone.opacity > 0.05));

      // Cursor central más visible
      ctx.save();
      ctx.fillStyle = 'rgba(100, 150, 255, 1)';
      ctx.beginPath();
      ctx.arc(mousePos.x, mousePos.y, 6, 0, Math.PI * 2);
      ctx.fill();
      
      // Halo alrededor del cursor
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(mousePos.x, mousePos.y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [zones, mousePos]);

  return (
    <canvas
      ref={canvasRef}
      className="water-effect-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1
      }}
    />
  );
};

export default WaterEffect; 