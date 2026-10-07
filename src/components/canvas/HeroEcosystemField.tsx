// src/components/canvas/HeroEcosystemField.tsx
import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  category: 'core' | 'ai' | 'algo' | 'hackathon' | 'system';
  radius: number;
}

const NODES_DATA: Omit<Node, 'x' | 'y' | 'vx' | 'vy'>[] = [
  { label: 'C++', category: 'algo', radius: 4 },
  { label: 'Java', category: 'core', radius: 3.5 },
  { label: 'Python', category: 'ai', radius: 4 },
  { label: 'TypeScript', category: 'system', radius: 3.5 },
  { label: 'RAG Pipeline', category: 'ai', radius: 4.5 },
  { label: 'Vector DB', category: 'ai', radius: 3 },
  { label: 'KPR Winner', category: 'hackathon', radius: 5 },
  { label: 'ACPIA', category: 'ai', radius: 4.5 },
  { label: 'EduPulse', category: 'hackathon', radius: 4 },
  { label: 'KCE Smart Bus', category: 'system', radius: 4.5 },
  { label: '1,000+ Solved', category: 'algo', radius: 5 },
  { label: 'Supabase RLS', category: 'system', radius: 3 },
  { label: 'PostgreSQL', category: 'core', radius: 3.5 },
  { label: 'PR #18161', category: 'system', radius: 3.5 },
  { label: 'NIT Trichy', category: 'hackathon', radius: 4 },
];

export const HeroEcosystemField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse coordinates for interactive proximity
    let mouseX = width / 2;
    let mouseY = height / 2;
    let mouseActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      mouseActive = true;
    };

    const handleMouseLeave = () => {
      mouseActive = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Initialize nodes with random positions within canvas
    const nodes: Node[] = NODES_DATA.map((d) => ({
      ...d,
      x: Math.random() * (width - 120) + 60,
      y: Math.random() * (height - 120) + 60,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect nodes within threshold distance
      const connectionThreshold = Math.min(width, height) * 0.35;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionThreshold) {
            const alpha = (1 - dist / connectionThreshold) * 0.18;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(120, 87, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw and update nodes
      nodes.forEach((node) => {
        // Move nodes
        node.x += node.vx;
        node.y += node.vy;

        // Bounce on boundaries with padding
        if (node.x <= 40 || node.x >= width - 40) node.vx *= -1;
        if (node.y <= 40 || node.y >= height - 40) node.vy *= -1;

        // Interactive mouse gentle push
        if (mouseActive) {
          const mdx = node.x - mouseX;
          const mdy = node.y - mouseY;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 140 && mdist > 0) {
            const force = (140 - mdist) / 140 * 0.8;
            node.x += (mdx / mdist) * force;
            node.y += (mdy / mdist) * force;
          }
        }

        // Draw node aura
        const gradient = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          node.radius * 3
        );
        gradient.addColorStop(0, 'rgba(120, 87, 255, 0.4)');
        gradient.addColorStop(1, 'rgba(120, 87, 255, 0)');

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.category === 'hackathon' ? '#A78BFA' : '#7857FF';
        ctx.fill();

        // Draw node label
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.fillText(node.label, node.x + node.radius + 6, node.y + 3);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-auto opacity-70">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
