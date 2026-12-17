import React, { useEffect, useRef } from 'react';
import { useTOContext } from '../../hooks';
import { Triangle } from '../../types/triangle';
//import '../CSS/styleComponent.css'

interface TOCanvasProps{
  //targetRef: React.RefObject<HTMLElement | null>;
  zIndex? : number;
}

// Permet de créer un triangle pour avoir le feedback
export function creaTriangle(
  ctx: CanvasRenderingContext2D,
  path: Path2D,
  triangle: Triangle,
  angle: number
) {
  
  path.moveTo(triangle.A.x, triangle.A.y);
  path.lineTo(triangle.B.x, triangle.B.y);
  path.lineTo(triangle.C.x, triangle.C.y);
  path.lineTo(triangle.A.x, triangle.A.y);
  
  ctx.fillStyle = 'rgb(200, 0, 0)';
  ctx.fill(path);
  ctx.stroke(path);

  ctx.font = 'bold 10px Verdana, Arial, serif';
  ctx.fillStyle = 'rgb(0, 0, 0)';
  ctx.fillText(
    '' + Math.round(angle),
    triangle.barycentre.x + 30,
    triangle.barycentre.y + 30
  );
}

export const TOCanvas: React.FC<TOCanvasProps> = ({ zIndex = 1 }) => {
  const { tangibleObjects } = useTOContext();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  console.log("TOCanvas Rerender");

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, screen.width, screen.height);
      if (tangibleObjects && tangibleObjects.length > 0) {
        const path = new Path2D();
        for (let i = 0; i < tangibleObjects.length; i++) {
          creaTriangle(
            ctx,
            path,
            tangibleObjects[i].triangle,
            tangibleObjects[i].angle
          );
        }
      }
  }, [tangibleObjects]);

  return (
    <canvas
      id="canva"
      className="canvas"
      width={window.innerWidth}
      height={window.innerHeight}
      ref={canvasRef}
      style={{
        height: '100vh',
        width: '100vw',
        position: 'absolute',
        pointerEvents: 'none',
        border: '2px solid red',
        boxSizing: 'border-box',
        zIndex,
      }}
    />
  );
};
