import { useEffect, useMemo, useRef } from "react";

function HybridBackground() {
  const canvasRef = useRef(null);

  const pointCloudDots = useMemo(() => {
    return Array.from({ length: 180 }, (_, index) => {
      const angle = index * 0.31;
      const radiusX = 30 + (index % 19) * 9;
      const radiusY = 16 + (index % 13) * 7;

      return {
        id: index,
        cx: 560 + Math.cos(angle) * radiusX + Math.sin(index) * 14,
        cy: 290 + Math.sin(angle * 1.2) * radiusY,
        r: index % 12 === 0 ? 1.7 : 1.1,
        opacity: index % 5 === 0 ? 0.7 : 0.38,
      };
    });
  }, []);

  const cityDots = useMemo(() => {
    return Array.from({ length: 260 }, (_, index) => {
      const x = 230 + (index % 80) * 5.2 + Math.sin(index * 0.7) * 40;
      const y = 120 + Math.floor(index / 80) * 30 + Math.cos(index * 0.5) * 24;

      return {
        id: index,
        x,
        y,
        opacity: 0.12 + (index % 7) * 0.04,
      };
    });
  }, []);

  const gridCells = useMemo(() => {
    return Array.from({ length: 90 }, (_, index) => {
      const row = Math.floor(index / 10);
      const col = index % 10;

      return {
        id: index,
        x: 670 + col * 28,
        y: 205 + row * 24,
      };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationFrameId;
    let nodes = [];

    function createNode() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        radius: Math.random() * 1.3 + 0.6,
        warm: Math.random() > 0.82,
      };
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nodeCount = width < 768 ? 45 : 90;
      nodes = Array.from({ length: nodeCount }, createNode);
    }

    function draw() {
      const maxDistance = width < 768 ? 100 : 145;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.08;

            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.warm
          ? "rgba(255, 122, 26, 0.52)"
          : "rgba(34, 211, 238, 0.36)";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    }

    resizeCanvas();
    draw();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="hybrid-background" aria-hidden="true">
      <div className="background-base" />
      <div className="background-vignette" />
      <div className="warm-glow warm-glow-left" />
      <div className="warm-glow warm-glow-right" />
      <canvas ref={canvasRef} className="neural-canvas" />

      <svg
        className="autonomous-overlay"
        viewBox="0 0 1000 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* faint city / point cloud */}
        <g className="city-point-cloud">
          {cityDots.map((dot) => (
            <circle key={dot.id} cx={dot.x} cy={dot.y} r="1.2" opacity={dot.opacity} />
          ))}
        </g>

        {/* road perspective lines */}
        <g className="road-lines">
          <path d="M405 520 C470 440 500 390 545 315" />
          <path d="M510 540 C555 445 575 390 600 315" />
          <path d="M620 540 C630 445 635 390 638 315" />
          <path d="M735 540 C700 445 680 390 660 315" />
          <path d="M855 540 C770 440 720 385 685 315" />

          <path d="M420 510 H860" />
          <path d="M445 470 H835" />
          <path d="M472 430 H805" />
          <path d="M500 390 H775" />
          <path d="M530 350 H740" />
        </g>

        {/* lidar/depth rings */}
        <g className="lidar-rings">
          <ellipse cx="590" cy="450" rx="245" ry="92" />
          <ellipse cx="590" cy="450" rx="195" ry="72" />
          <ellipse cx="590" cy="450" rx="145" ry="53" />
          <ellipse cx="590" cy="450" rx="92" ry="34" />
          <ellipse cx="590" cy="450" rx="42" ry="16" />
        </g>

        {/* car body */}
        <g className="car-wire">
          <rect x="540" y="392" width="104" height="72" rx="4" />
          <path d="M552 392 L570 362 H615 L637 392" />
          <path d="M570 362 L575 392" />
          <path d="M615 362 L610 392" />
          <path d="M552 425 H642" />
          <circle cx="562" cy="466" r="8" />
          <circle cx="622" cy="466" r="8" />
        </g>

        {/* bounding boxes */}
        <g className="detection-boxes">
          <rect x="512" y="356" width="158" height="128" />
          <rect x="710" y="248" width="72" height="62" />
          <rect x="430" y="236" width="54" height="46" />
          <rect x="594" y="214" width="48" height="40" />
        </g>

        {/* right feature map */}
        <g className="feature-map">
          {gridCells.map((cell) => (
            <rect key={cell.id} x={cell.x} y={cell.y} width="28" height="24" />
          ))}
          <rect x="725" y="238" width="30" height="24" className="hot-cell" />
          <rect x="754" y="260" width="30" height="24" className="hot-cell" />
          <rect x="780" y="285" width="30" height="24" className="cool-cell" />
        </g>

        {/* labels and brackets */}
        <g className="hud-labels">
          <path d="M700 108 H870" />
          <path d="M650 95 V130" />
          <path d="M650 95 H675" />
          <path d="M908 190 H930" />
          <path d="M930 190 V224" />

          <text x="672" y="95">DEPTH</text>
          <text x="820" y="430">FEAT. MAP</text>
          <text x="415" y="610">POINT CLOUD</text>
        </g>

        {/* bottom-right mesh wave */}
        <g className="mesh-wave">
          <path d="M705 560 C760 525 815 585 875 545 C930 507 965 555 1000 525" />
          <path d="M700 582 C760 542 815 602 875 562 C930 526 965 572 1000 548" />
          <path d="M695 604 C760 565 815 622 875 584 C930 548 965 592 1000 570" />
        </g>
      </svg>
    </div>
  );
}

export default HybridBackground;