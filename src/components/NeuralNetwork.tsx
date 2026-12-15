import { useEffect, useRef, useState } from 'react';

interface Node {
  x: number;
  y: number;
  radius: number;
  color: string;
  logoSrc: string;
  name: string;
  angle: number;
  speed: number;
  orbitRadius: number;
  image?: HTMLImageElement;
  imageLoaded?: boolean;
}

export const NeuralNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const nodesRef = useRef<Node[]>([]);
  const centralNodeRef = useRef<Node | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Platform logos with Imgur direct links (CORS-friendly)
    const platforms: Array<{ name: string; color: string; logoSrc: string; orbitRadiusMultiplier: number }> = [
      { 
        name: 'ClickUp', 
        color: '#FF6B35', 
        logoSrc: 'https://i.imgur.com/HnhtnwU.png', 
        orbitRadiusMultiplier: 0.8 
      },
      { 
        name: 'Google', 
        color: '#4285F4', 
        logoSrc: 'https://i.imgur.com/g9V9rZ1.png', 
        orbitRadiusMultiplier: 1.2 
      },
      { 
        name: 'Monday', 
        color: '#5B8DEE', 
        logoSrc: 'https://i.imgur.com/0QZryrQ.png', 
        orbitRadiusMultiplier: 0.9 
      },
      { 
        name: 'Apify', 
        color: '#FFA500', 
        logoSrc: 'https://i.imgur.com/Bs0dX0t.png', 
        orbitRadiusMultiplier: 1.3 
      },
      { 
        name: 'Salesforce', 
        color: '#00A1E0', 
        logoSrc: 'https://i.imgur.com/PHbE3Bf.png', 
        orbitRadiusMultiplier: 0.7 
      },
      { 
        name: 'Supabase', 
        color: '#3ECF8E', 
        logoSrc: 'https://i.imgur.com/E9Yy8pA.png', 
        orbitRadiusMultiplier: 1.1 
      },
      { 
        name: 'Zapier', 
        color: '#FF4A73', 
        logoSrc: 'https://cdn.zapier.com/zapier/images/favicon.ico', 
        orbitRadiusMultiplier: 0.85 
      },
    ];

    const initializeNodes = () => {
      const isMobile = canvas.width < 768;
      const isTablet = canvas.width >= 768 && canvas.width < 1024;
      
      // Position: centered on mobile, right side on desktop
      const centerX = isMobile ? canvas.width / 2 : canvas.width * 0.75;
      const centerY = canvas.height / 2;
      
      // Scale orbit radius based on screen size
      const baseOrbitRadius = isMobile 
        ? Math.min(canvas.width * 0.25, 120)
        : isTablet
        ? Math.min(canvas.width * 0.2, 150)
        : Math.min(canvas.width * 0.15, 200);
      
      // Scale node sizes
      const nodeRadius = isMobile ? 30 : isTablet ? 38 : 45;
      const centralRadius = isMobile ? 40 : isTablet ? 50 : 60;

      const nodes: Node[] = platforms.map((platform, index) => {
        const angle = (index / platforms.length) * Math.PI * 2;
        const orbitRadius = baseOrbitRadius * platform.orbitRadiusMultiplier;
        return {
          x: centerX + Math.cos(angle) * orbitRadius,
          y: centerY + Math.sin(angle) * orbitRadius,
          radius: nodeRadius,
          color: platform.color,
          logoSrc: platform.logoSrc,
          name: platform.name,
          angle: angle,
          speed: (0.0004 + Math.random() * 0.0002) * 0.5,
          orbitRadius: orbitRadius,
          imageLoaded: false,
        };
      });

      nodesRef.current = nodes;

      // Central node with n8n logo
      const centralNode: Node = {
        x: centerX,
        y: centerY,
        radius: centralRadius,
        color: '#EA4B71',
        logoSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/N8n_logo.png/240px-N8n_logo.png',
        name: 'n8n',
        angle: 0,
        speed: 0,
        orbitRadius: 0,
        imageLoaded: false,
      };
      
      centralNodeRef.current = centralNode;
    };

    // Set canvas size and reinitialize on resize
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initializeNodes();
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Load images with proper error handling
    let loadedCount = 0;
    const totalImages = platforms.length + 1;

    const loadImage = (node: Node) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        node.image = img;
        node.imageLoaded = true;
        loadedCount++;
        console.log(`✓ Loaded: ${node.name}`);
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
        }
      };
      
      img.onerror = () => {
        console.error(`✗ Failed to load: ${node.name} from ${node.logoSrc}`);
        node.imageLoaded = false;
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
        }
      };
      
      img.src = node.logoSrc;
    };

    // Load all images
    nodesRef.current.forEach(loadImage);
    if (centralNodeRef.current) {
      loadImage(centralNodeRef.current);
    }

    // Start animation after 500ms even if images haven't loaded
    const timeoutId = setTimeout(() => {
      if (!imagesLoaded) {
        console.log('Starting animation with partial image loading');
        setImagesLoaded(true);
      }
    }, 500);

    let animationFrame: number;
    let time = 0;

    const drawNode = (node: Node, pulse: number, isCentral: boolean = false) => {
      if (!ctx) return;

      // Outer glow
      const gradient = ctx.createRadialGradient(
        node.x, node.y, node.radius * 0.5, 
        node.x, node.y, node.radius * (1 + pulse * 0.2)
      );
      gradient.addColorStop(0, node.color + '40');
      gradient.addColorStop(0.5, node.color + '20');
      gradient.addColorStop(1, node.color + '00');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius * (1 + pulse * 0.2), 0, Math.PI * 2);
      ctx.fill();

      // Inner circle with blur
      ctx.shadowBlur = 15;
      ctx.shadowColor = node.color;
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius * 0.75, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Inner fill
      ctx.fillStyle = node.color + '10';
      ctx.fill();

      // Draw logo if loaded, otherwise show text
      if (node.image && node.imageLoaded) {
        try {
          const logoSize = isCentral ? node.radius * 1.2 : node.radius * 1.0;
          ctx.drawImage(
            node.image,
            node.x - logoSize / 2,
            node.y - logoSize / 2,
            logoSize,
            logoSize
          );
        } catch (e) {
          // Fallback to text if drawing fails
          drawTextFallback(node, isCentral);
        }
      } else {
        // Show text fallback
        drawTextFallback(node, isCentral);
      }
    };

    const drawTextFallback = (node: Node, isCentral: boolean) => {
      if (!ctx) return;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold ${node.radius * (isCentral ? 0.4 : 0.25)}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.name, node.x, node.y);
    };

    const drawConnection = (from: Node, to: Node, opacity: number) => {
      if (!ctx) return;

      ctx.strokeStyle = `rgba(0, 217, 255, ${opacity * 0.3})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.lineDashOffset = -time * 0.1;
      
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      
      ctx.setLineDash([]);
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const currentNodes = nodesRef.current;
      const currentCentralNode = centralNodeRef.current;
      if (!currentCentralNode) return;

      // Update node positions
      const newCenterX = canvas.width * 0.75;
      const newCenterY = canvas.height / 2;
      const baseOrbitRadius = Math.min(canvas.width * 0.15, 200);

      currentNodes.forEach((node, index) => {
        node.angle += node.speed;
        const multiplier = platforms[index].orbitRadiusMultiplier;
        node.orbitRadius = baseOrbitRadius * multiplier;
        node.x = newCenterX + Math.cos(node.angle) * node.orbitRadius;
        node.y = newCenterY + Math.sin(node.angle) * node.orbitRadius;
      });

      currentCentralNode.x = newCenterX;
      currentCentralNode.y = newCenterY;

      // Draw connections
      const pulse = Math.sin(time * 0.02) * 0.5 + 0.5;
      currentNodes.forEach((node, i) => {
        drawConnection(node, currentCentralNode, 0.6 + pulse * 0.4);
        const nextNode = currentNodes[(i + 1) % currentNodes.length];
        drawConnection(node, nextNode, 0.3 + pulse * 0.2);
      });

      // Draw nodes
      currentNodes.forEach((node) => {
        drawNode(node, pulse, false);
      });

      // Draw central node
      drawNode(currentCentralNode, pulse * 1.5, true);

      animationFrame = requestAnimationFrame(animate);
    };

    if (imagesLoaded) {
      animate();
    }

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
      clearTimeout(timeoutId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [imagesLoaded]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-40"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};