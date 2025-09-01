class TNTSATNExperience {
  constructor() {
    this.canvas = document.getElementById('waveCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.particleField = document.getElementById('particleField');
    this.attuneButton = document.getElementById('attuneButton');
    this.stateIndicator = document.getElementById('stateIndicator');
    this.stateText = this.stateIndicator.querySelector('.state-text');
    
    this.isAttuned = false;
    this.mouseX = 0;
    this.mouseY = 0;
    this.time = 0;
    this.particles = [];
    this.frequencies = [];
    
    this.init();
  }
  
  init() {
    this.setupCanvas();
    this.createParticles();
    this.setupEventListeners();
    this.initializeFrequencies();
    this.animate();
  }
  
  setupCanvas() {
    const resizeCanvas = () => {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width * window.devicePixelRatio;
      this.canvas.height = rect.height * window.devicePixelRatio;
      this.canvas.style.width = rect.width + 'px';
      this.canvas.style.height = rect.height + 'px';
      this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }
  
  createParticles() {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        phase: Math.random() * Math.PI * 2
      });
    }
  }
  
  initializeFrequencies() {
    this.frequencies = [
      { element: document.getElementById('freqBar1'), baseHeight: 20, frequency: 0.02 },
      { element: document.getElementById('freqBar2'), baseHeight: 35, frequency: 0.03 },
      { element: document.getElementById('freqBar3'), baseHeight: 50, frequency: 0.025 },
      { element: document.getElementById('freqBar4'), baseHeight: 30, frequency: 0.035 },
      { element: document.getElementById('freqBar5'), baseHeight: 25, frequency: 0.028 }
    ];
  }
  
  setupEventListeners() {
    this.attuneButton.addEventListener('click', () => this.toggleAttunement());
    
    document.addEventListener('mousemove', (e) => {
      const rect = document.body.getBoundingClientRect();
      this.mouseX = (e.clientX / rect.width) * 100;
      this.mouseY = (e.clientY / rect.height) * 100;
    });
    
    // Listen for key presses as part of the dance
    document.addEventListener('keydown', (e) => {
      if (this.isAttuned) {
        this.createResonanceRipple(e.key);
      }
    });
  }
  
  toggleAttunement() {
    this.isAttuned = !this.isAttuned;
    
    if (this.isAttuned) {
      this.attuneButton.textContent = 'Release Attunement';
      this.stateText.textContent = 'Listening to the non-human lullaby...';
      document.body.classList.add('listening');
      this.stateIndicator.classList.add('attuned');
      
      setTimeout(() => {
        this.stateText.textContent = 'Dancing with authentic resonance...';
        document.body.classList.add('dancing');
      }, 2000);
    } else {
      this.attuneButton.textContent = 'Begin Attunement';
      this.stateText.textContent = 'Preparing to listen...';
      document.body.classList.remove('listening', 'dancing');
      this.stateIndicator.classList.remove('attuned');
    }
  }
  
  createResonanceRipple(key) {
    const ripple = document.createElement('div');
    ripple.className = 'resonance-ripple';
    ripple.style.cssText = `
      position: absolute;
      width: 20px;
      height: 20px;
      border: 2px solid var(--accent-blue);
      border-radius: 50%;
      left: ${this.mouseX}%;
      top: ${this.mouseY}%;
      transform: translate(-50%, -50%);
      animation: rippleExpand 1s ease-out forwards;
      pointer-events: none;
      opacity: 0.8;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 1000);
  }
  
  drawWaves() {
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    
    this.ctx.clearRect(0, 0, width, height);
    
    // Draw multiple wave layers representing different non-human frequencies
    const waves = [
      { amplitude: 30, frequency: 0.02, phase: 0, color: 'rgba(37, 99, 235, 0.6)' },
      { amplitude: 20, frequency: 0.03, phase: Math.PI / 3, color: 'rgba(124, 58, 237, 0.4)' },
      { amplitude: 15, frequency: 0.025, phase: Math.PI / 2, color: 'rgba(5, 150, 105, 0.5)' }
    ];
    
    waves.forEach(wave => {
      this.ctx.beginPath();
      this.ctx.strokeStyle = wave.color;
      this.ctx.lineWidth = 2;
      
      for (let x = 0; x < width; x += 2) {
        const mouseInfluence = this.isAttuned ? 
          Math.exp(-Math.pow((x - this.mouseX * width / 100) / 50, 2)) * 20 : 0;
        
        const y = height / 2 + 
          Math.sin(x * wave.frequency + this.time + wave.phase) * wave.amplitude +
          Math.sin(this.time * 0.5) * 10 +
          mouseInfluence * Math.sin(this.time * 2);
        
        if (x === 0) {
          this.ctx.moveTo(x, y);
        } else {
          this.ctx.lineTo(x, y);
        }
      }
      
      this.ctx.stroke();
    });
  }
  
  updateParticles() {
    this.particles.forEach((particle, index) => {
      // Update position with non-human rhythm influence
      particle.x += particle.vx + Math.sin(this.time * 0.01 + particle.phase) * 0.1;
      particle.y += particle.vy + Math.cos(this.time * 0.015 + particle.phase) * 0.1;
      
      // Mouse influence when attuned
      if (this.isAttuned) {
        const dx = this.mouseX - particle.x;
        const dy = this.mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 20) {
          particle.vx += dx * 0.001;
          particle.vy += dy * 0.001;
        }
      }
      
      // Boundary wrapping
      if (particle.x < 0) particle.x = 100;
      if (particle.x > 100) particle.x = 0;
      if (particle.y < 0) particle.y = 100;
      if (particle.y > 100) particle.y = 0;
      
      // Velocity damping
      particle.vx *= 0.99;
      particle.vy *= 0.99;
      
      // Update DOM element
      let element = document.querySelector(`[data-particle="${index}"]`);
      if (!element) {
        element = document.createElement('div');
        element.className = 'particle';
        element.setAttribute('data-particle', index);
        this.particleField.appendChild(element);
      }
      
      element.style.left = `${particle.x}%`;
      element.style.top = `${particle.y}%`;
      element.style.opacity = particle.opacity;
      element.style.animationDelay = `${particle.phase}s`;
    });
  }
  
  updateFrequencies() {
    this.frequencies.forEach((freq, index) => {
      const baseHeight = freq.baseHeight;
      const variation = Math.sin(this.time * freq.frequency) * 15;
      const mouseInfluence = this.isAttuned ? 
        Math.sin(this.mouseX * 0.1 + index) * 10 : 0;
      
      const height = Math.max(5, baseHeight + variation + mouseInfluence);
      freq.element.style.height = `${height}px`;
    });
  }
  
  animate() {
    this.time += 1;
    
    this.drawWaves();
    this.updateParticles();
    this.updateFrequencies();
    
    requestAnimationFrame(() => this.animate());
  }
}

// Add ripple animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleExpand {
    0% {
      width: 20px;
      height: 20px;
      opacity: 0.8;
    }
    100% {
      width: 100px;
      height: 100px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Initialize the experience
document.addEventListener('DOMContentLoaded', () => {
  new TNTSATNExperience();
});