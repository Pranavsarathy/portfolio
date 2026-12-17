/**
 * FERNHOLLOW x PRANAV S PORTFOLIO
 * 3D Valley Particle Engine, Web Audio Synthesizer, & Interactive UI
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. PROJECT DATA & ARCHITECTURE DEFINITIONS
  // --------------------------------------------------------------------------
  const PROJECTS_DATA = {
    nexus: {
      title: 'Nexus AI',
      badge: 'LLM & RAG MULTIMODAL ASSISTANT',
      category: 'Generative AI & Multimodal Intelligence',
      summary: 'Developed an AI-powered assistant utilizing Large Language Models and Retrieval-Augmented Generation for intelligent conversation, multimodal image recognition, and automated document analysis.',
      problem: 'Information silos and multimodal fragmentation prevent users from obtaining grounded reasoning across disparate formats (text documents, images, and queries).',
      architecture: 'Combines vision-language encoders and dense vector embeddings with vector stores. Features a contextual RAG pipeline that chunks and indexes uploaded documents, performing semantic retrieval with citations while supporting multi-modal image interpretation.',
      techStack: ['LLM', 'RAG Pipelines', 'Hugging Face', 'Image Recognition', 'Document Analyse', 'Python', 'Vector DB', 'Vercel'],
      liveUrl: 'https://frontend-o63p10zw0-pranav-f159.vercel.app/dashboard'
    },
    agent: {
      title: 'Powerful AI Agent',
      badge: 'AUTONOMOUS REASONING & TOOL AUTOMATION',
      category: 'AI Agents & Automation',
      summary: 'AI agent project focused on intelligent task handling, multi-step reasoning, and tool-assisted automation with self-correcting execution paths.',
      problem: 'Standard LLMs lack agency and cannot autonomously plan, execute multi-step workflows, or use external tools deterministically.',
      architecture: 'Engineered using LangChain and LangGraph state graphs. Deconstructs user objectives into discrete action nodes (search, code execution, data fetch). Employs ReAct loops with guardrails and self-correction checks.',
      techStack: ['LangChain', 'LangGraph', 'Python', 'LLM Prompt Engineering', 'REST APIs', 'Autonomous Agents']
    },
    bi: {
      title: 'Own Business Intelligence Application',
      badge: 'POWER BI-INSPIRED ANALYTICS PLATFORM',
      category: 'Business Intelligence & Big Data',
      summary: 'An advanced Power BI-inspired business intelligence platform that transforms raw data into interactive dashboards, real-time visualizations, and actionable insights through powerful data analytics and reporting tools.',
      problem: 'Traditional BI platforms are often expensive, bloated, and challenging to customize for flexible data pipelines.',
      architecture: 'Features an end-to-end analytical pipeline supporting dataset ingestion, automated schema validation, dynamic KPI metrics calculation, cross-filtering chart widgets, and real-time report generation.',
      techStack: ['Business Intelligence', 'Data Analytics', 'Pandas', 'NumPy', 'Interactive Dashboards', 'Reporting Tools', 'Python', 'Vercel'],
      liveUrl: 'https://visualiq-ai-frontend.vercel.app/'
    },
    resume: {
      title: 'AI Resume Analysis',
      badge: 'NLP & SEMANTIC CANDIDATE EVALUATION',
      category: 'Natural Language Processing',
      summary: 'AI-powered application for analyzing resumes and extracting relevant candidate information to support intelligent resume evaluation and skill matching.',
      problem: 'Traditional keyword-based applicant tracking systems discard qualified applicants due to strict keyword mismatches and lack contextual semantic comprehension.',
      architecture: 'Extracts entities and sections using regex and transformer-based sentence embeddings. Calculates cosine similarity between candidate experience vectors and job descriptions, highlighting key skill gaps.',
      techStack: ['Python', 'NLP', 'Sentence Transformers', 'Information Extraction', 'Streamlit']
    },
    gpt: {
      title: 'AI GPT',
      badge: 'CONVERSATIONAL INTELLIGENCE PLATFORM',
      category: 'Generative AI',
      summary: 'AI-based conversational application designed to interact with users, maintain dialogue context, and generate intelligent, context-aware responses.',
      problem: 'Generic chat interfaces lack persistence, structured prompt chains, and domain-specific knowledge adaptation.',
      architecture: 'Built on optimized prompt engineering pipelines, streaming WebSocket/HTTP response protocols, and sliding-window token management for coherent long-term conversations.',
      techStack: ['Transformers', 'LLM', 'Prompt Engineering', 'Python', 'REST APIs', 'Vercel'],
      liveUrl: 'https://aigptpro.vercel.app/chat'
    },
    traffic: {
      title: 'Traffic Detection System',
      badge: 'REAL-TIME COMPUTER VISION',
      category: 'Computer Vision & Deep Learning',
      summary: 'Computer-vision based system designed to detect and analyze traffic density and flow metrics in real-time using state-of-the-art AI/ML techniques.',
      problem: 'Static traffic light timings exacerbate urban traffic jams and increase carbon emissions.',
      architecture: 'Processes live video feeds using object detection pipelines (YOLO / OpenCV), calculating bounding boxes, centroid tracking, and lane velocity estimates in real-time.',
      techStack: ['Computer Vision', 'OpenCV', 'AI/ML', 'Video Processing', 'Object Detection']
    },
    datavis: {
      title: 'Data Visualization Application',
      badge: 'DYNAMIC DATA SUITE',
      category: 'Data Engineering & Analytics',
      summary: 'Comprehensive application for cleaning, analyzing, and presenting data through interactive visualizations, statistical distributions, and dynamic dashboards.',
      problem: 'Non-technical stakeholders struggle to clean messy datasets and generate meaningful statistical graphs quickly.',
      architecture: 'Provides automated schema detection, missing value imputation, distribution histograms, correlation heatmaps, and customizable presentation-ready chart exports.',
      techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Data Cleaning', 'Plotting APIs']
    },
    codereviewer: {
      title: 'AI Code Reviewer',
      badge: 'AUTOMATED CODE INTELLIGENCE',
      category: 'Developer Tools & Generative AI',
      summary: 'An AI-powered Code Reviewer that automatically analyzes source code, identifies bugs, detects potential errors, suggests improvements, and provides intelligent feedback to help developers write clean, efficient, and maintainable code.',
      problem: 'Manual code reviews are time-consuming and often miss subtle logic bugs, security anti-patterns, and maintainability issues before code reaches production.',
      architecture: 'Combines AST-aware code parsing with structured LLM review prompts to evaluate correctness, edge cases, complexity, and style, returning actionable line-level suggestions and refactored snippets.',
      techStack: ['LLM', 'Python', 'Static Analysis', 'Prompt Engineering', 'REST APIs', 'Clean Code', 'Vercel'],
      liveUrl: 'https://sentinel-ai-ten-alpha.vercel.app'
    },
    aiengineer: {
      title: 'Autonomous AI Engineer Platform',
      badge: 'AUTONOMOUS SOFTWARE ENGINEERING',
      category: 'AI Agents & Developer Platforms',
      summary: 'End-to-end autonomous software engineering platform capable of planning, generating, testing, and iterating on full-stack codebases with multi-agent orchestration.',
      problem: 'Building and maintaining software requires coordinating requirements breakdown, architecture design, code generation, debugging, and verification across multiple steps.',
      architecture: 'Orchestrates specialized planner, coder, and verifier agents in a stateful LangGraph workflow with sandboxed command execution, automated error-recovery loops, and iterative refinement.',
      techStack: ['Autonomous Agents', 'LangGraph', 'LLM', 'Python', 'Code Generation', 'REST APIs', 'Vercel'],
      liveUrl: 'https://devmind-ai-platform-eight.vercel.app/auth'
    }
  };

  // --------------------------------------------------------------------------
  // 2. 3D GLOWING FLOWER VALLEY (Three.js Engine)
  // --------------------------------------------------------------------------
  let scene, camera, renderer;
  let flowerPoints, leafPoints, dustParticles;
  let flowerMaterial, leafMaterial;
  let cameraSpline;
  let splineProgress = 0;
  let isHoverTransition = false;
  let hoverDispersion = 0; // 0 (normal) to 1 (dispersed floating)
  let mouse = { x: 0, y: 0, targetX: 0, targetY: 0, worldX: 0, worldY: 0 };
  let scrollSpeed = 0.00015;
  let virtualScroll = 0;
  let lastTime = performance.now();

  function initValley() {
    const container = document.getElementById('valley-container');
    const canvas = document.getElementById('valley-canvas');

    if (!window.THREE) {
      console.warn('Three.js failed to load. Valley background gracefully disabled.');
      dismissLoader();
      return;
    }

    // 1. Scene setup
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08080a, 0.008);

    // 2. Camera setup
    camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 20);

    // 3. Renderer setup
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 4. Generate Procedural Camera Flight Path (Curved Spline through valley)
    const curvePoints = [
      new THREE.Vector3(0, 4, 30),
      new THREE.Vector3(15, 6, 0),
      new THREE.Vector3(-10, 4, -40),
      new THREE.Vector3(12, 7, -80),
      new THREE.Vector3(0, 5, -120),
      new THREE.Vector3(-15, 6, -160),
      new THREE.Vector3(0, 4, -200)
    ];
    cameraSpline = new THREE.CatmullRomCurve3(curvePoints, true);

    // 5. Create Flower & Leaf Particle Geometries
    createFlowerValley();
    createDustParticles();

    // 6. Event Listeners
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });

    // Dismiss loader
    setTimeout(dismissLoader, 600);

    // Start Animation Loop
    animate();
  }

  // Generates custom glowing point-sprite texture programmatically (no external image dependency)
  function createParticleTexture(type) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    if (type === 'flower') {
      // Cream-to-gold-to-emerald bioluminescent glow
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.2, 'rgba(245, 239, 226, 0.9)');
      grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.5)');
      grad.addColorStop(0.8, 'rgba(16, 185, 129, 0.2)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else if (type === 'leaf') {
      // Soft forest green and emerald
      grad.addColorStop(0, 'rgba(245, 239, 226, 0.8)');
      grad.addColorStop(0.3, 'rgba(16, 185, 129, 0.6)');
      grad.addColorStop(0.7, 'rgba(6, 78, 59, 0.3)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      // Ambient floating stardust
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      grad.addColorStop(0.4, 'rgba(245, 239, 226, 0.4)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  function createFlowerValley() {
    const FLOWER_COUNT = 3800;
    const LEAF_COUNT = 3000;

    // Flowers
    const flowerGeo = new THREE.BufferGeometry();
    const flowerPositions = new Float32Array(FLOWER_COUNT * 3);
    const flowerOriginal = new Float32Array(FLOWER_COUNT * 3);
    const flowerScales = new Float32Array(FLOWER_COUNT);

    for (let i = 0; i < FLOWER_COUNT; i++) {
      const i3 = i * 3;
      // Valley terrain formula: wide X, undulating Y terrain, long negative Z corridor
      const x = (Math.random() - 0.5) * 80;
      const z = (Math.random() - 0.5) * 260 - 60;
      // valley dip in the center (higher at edges, low in middle)
      const valleyCurve = Math.pow(x / 40, 2) * 8;
      const hills = Math.sin(x * 0.1) * Math.cos(z * 0.05) * 2.5;
      const y = -2 + valleyCurve + hills + (Math.random() * 0.8);

      flowerPositions[i3] = x;
      flowerPositions[i3 + 1] = y;
      flowerPositions[i3 + 2] = z;

      flowerOriginal[i3] = x;
      flowerOriginal[i3 + 1] = y;
      flowerOriginal[i3 + 2] = z;

      flowerScales[i] = Math.random() * 1.5 + 0.8;
    }

    flowerGeo.setAttribute('position', new THREE.BufferAttribute(flowerPositions, 3));
    flowerGeo.setAttribute('originalPos', new THREE.BufferAttribute(flowerOriginal, 3));
    flowerGeo.setAttribute('scale', new THREE.BufferAttribute(flowerScales, 1));

    flowerMaterial = new THREE.PointsMaterial({
      size: 1.8,
      map: createParticleTexture('flower'),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xf5efe2
    });

    flowerPoints = new THREE.Points(flowerGeo, flowerMaterial);
    scene.add(flowerPoints);

    // Leaves
    const leafGeo = new THREE.BufferGeometry();
    const leafPositions = new Float32Array(LEAF_COUNT * 3);
    const leafOriginal = new Float32Array(LEAF_COUNT * 3);

    for (let i = 0; i < LEAF_COUNT; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 90;
      const z = (Math.random() - 0.5) * 280 - 60;
      const valleyCurve = Math.pow(x / 45, 2) * 8;
      const y = -2.5 + valleyCurve + (Math.random() * 0.6);

      leafPositions[i3] = x;
      leafPositions[i3 + 1] = y;
      leafPositions[i3 + 2] = z;

      leafOriginal[i3] = x;
      leafOriginal[i3 + 1] = y;
      leafOriginal[i3 + 2] = z;
    }

    leafGeo.setAttribute('position', new THREE.BufferAttribute(leafPositions, 3));
    leafGeo.setAttribute('originalPos', new THREE.BufferAttribute(leafOriginal, 3));

    leafMaterial = new THREE.PointsMaterial({
      size: 1.2,
      map: createParticleTexture('leaf'),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0x6ee7b7
    });

    leafPoints = new THREE.Points(leafGeo, leafMaterial);
    scene.add(leafPoints);
  }

  function createDustParticles() {
    const DUST_COUNT = 600;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(DUST_COUNT * 3);

    for (let i = 0; i < DUST_COUNT * 3; i += 3) {
      dustPositions[i] = (Math.random() - 0.5) * 60;
      dustPositions[i + 1] = Math.random() * 20;
      dustPositions[i + 2] = (Math.random() - 0.5) * 200 - 50;
    }

    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.9,
      map: createParticleTexture('dust'),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.55
    });

    dustParticles = new THREE.Points(dustGeo, dustMat);
    scene.add(dustParticles);
  }

  function onWindowResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function onMouseMove(e) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  function onTouchMove(e) {
    if (e.touches.length > 0) {
      mouse.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      virtualScroll += 0.0003;
    }
  }

  function onWheel(e) {
    virtualScroll += e.deltaY * 0.00003;
  }

  // Hover transition functions (eases flight to stop, disperses flowers outward)
  function startHoverTransition() {
    isHoverTransition = true;
    if (ambientSynth) ambientSynth.setHoverMuffle(true);
  }

  function stopHoverTransition() {
    isHoverTransition = false;
    if (ambientSynth) ambientSynth.setHoverMuffle(false);
  }

  function animate() {
    requestAnimationFrame(animate);

    const currentTime = performance.now();
    const delta = (currentTime - lastTime) * 0.001;
    lastTime = currentTime;

    // Smooth cursor interpolation
    mouse.targetX += (mouse.x - mouse.targetX) * 0.06;
    mouse.targetY += (mouse.y - mouse.targetY) * 0.06;

    // Hover transition interpolation
    const targetDispersion = isHoverTransition ? 1.0 : 0.0;
    hoverDispersion += (targetDispersion - hoverDispersion) * 0.04;

    // Advance camera progress along spline (drifts forward slowly, stops on hover)
    const effectiveSpeed = (scrollSpeed + virtualScroll) * (1 - hoverDispersion * 0.92);
    splineProgress = (splineProgress + effectiveSpeed) % 1;
    if (splineProgress < 0) splineProgress += 1;
    virtualScroll *= 0.92; // decay scroll impulse

    let camPos, lookAtPos;
    if (cameraSpline) {
      camPos = cameraSpline.getPointAt(splineProgress);
      lookAtPos = cameraSpline.getPointAt((splineProgress + 0.04) % 1);

      // Camera tilt toward mouse
      camera.position.x = camPos.x + mouse.targetX * 3.5;
      camera.position.y = camPos.y + mouse.targetY * 2.0;
      camera.position.z = camPos.z;

      lookAtPos.x += mouse.targetX * 2.0;
      lookAtPos.y += mouse.targetY * 1.5;
      camera.lookAt(lookAtPos);
    }

    // Physical repulsion from cursor in 3D flower valley
    if (flowerPoints && flowerPoints.geometry.attributes.position && camPos) {
      const positions = flowerPoints.geometry.attributes.position.array;
      const originals = flowerPoints.geometry.attributes.originalPos.array;
      const count = positions.length / 3;

      // Projected cursor position in valley depth space
      const cursorRepelWorldX = camPos.x + mouse.targetX * 24;
      const cursorRepelWorldY = camPos.y + mouse.targetY * 14;
      const cursorRepelWorldZ = camPos.z - 22;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const ox = originals[i3];
        const oy = originals[i3 + 1];
        const oz = originals[i3 + 2];

        // 1. Dispersion wave on CTA hover
        const dispX = Math.sin(i * 0.1 + currentTime * 0.001) * 6 * hoverDispersion;
        const dispY = (Math.cos(i * 0.2 + currentTime * 0.0015) * 5 + 3) * hoverDispersion;
        const dispZ = Math.sin(i * 0.15) * 4 * hoverDispersion;

        // 2. Real-time cursor repulsion (flowers part away as mouse glides)
        const dx = ox - cursorRepelWorldX;
        const dy = oy - cursorRepelWorldY;
        const dz = oz - cursorRepelWorldZ;
        const distSq = dx * dx + dy * dy + dz * dz;

        let pushX = 0, pushY = 0, pushZ = 0;
        if (distSq < 180) {
          const dist = Math.sqrt(distSq) + 0.001;
          const ratio = Math.max(0, 1 - dist / 13.5);
          const pushForce = Math.pow(ratio, 1.8) * 4.2;
          pushX = (dx / dist) * pushForce;
          pushY = (dy / dist) * pushForce * 0.6;
          pushZ = (dz / dist) * pushForce;
        }

        positions[i3] = ox + dispX + pushX;
        positions[i3 + 1] = oy + dispY + pushY;
        positions[i3 + 2] = oz + dispZ + pushZ;
      }
      flowerPoints.geometry.attributes.position.needsUpdate = true;
    }

    // Slow ambient rotation of dust
    if (dustParticles) {
      dustParticles.rotation.y = currentTime * 0.0001;
      dustParticles.rotation.x = Math.sin(currentTime * 0.0002) * 0.05;
    }

    renderer.render(scene, camera);
  }

  function dismissLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('gone');
    }
  }

  // --------------------------------------------------------------------------
  // 3. AMBIENT WEB AUDIO SYNTHESIZER
  // --------------------------------------------------------------------------
  class AmbientSynthesizer {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.filter = null;
      this.isPlaying = false;
      this.oscillators = [];
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Low-Pass Filter
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      this.filter.Q.setValueAtTime(2.5, this.ctx.currentTime);

      // Reverb / Delay simulation node
      const delay = this.ctx.createDelay();
      delay.delayTime.setValueAtTime(0.4, this.ctx.currentTime);
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.35, this.ctx.currentTime);

      delay.connect(delayFeedback);
      delayFeedback.connect(delay);

      this.masterGain.connect(this.filter);
      this.filter.connect(this.ctx.destination);
      this.filter.connect(delay);
      delay.connect(this.ctx.destination);

      // Ethereal Pentatonic Drone Frequencies (Root: D# / Eb)
      const freqs = [155.56, 233.08, 311.13, 466.16, 587.33]; // Eb3, Bb3, Eb4, Bb4, D5

      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Detune subtly for analog shimmer
        osc.detune.setValueAtTime((Math.random() - 0.5) * 8, this.ctx.currentTime);

        oscGain.gain.setValueAtTime(0.06 / (idx + 1), this.ctx.currentTime);

        osc.connect(oscGain);
        oscGain.connect(this.masterGain);
        osc.start();
        this.oscillators.push(osc);
      });
    }

    toggle() {
      if (!this.ctx) this.init();
      if (!this.ctx) return false;

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.isPlaying = !this.isPlaying;

      const targetGain = this.isPlaying ? 0.45 : 0.0001;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.4);

      return this.isPlaying;
    }

    setHoverMuffle(isMuffled) {
      if (!this.filter || !this.ctx) return;
      const targetFreq = isMuffled ? 320 : 800;
      this.filter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.3);
    }
  }

  let ambientSynth = null;

  // --------------------------------------------------------------------------
  // 4. INTERACTIVE UI & CURSOR MOVE EFFECTS
  // --------------------------------------------------------------------------
  function setupUI() {
    // 1. Initialize Lucide Icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // 2. Bioluminescent Stardust Cursor Trail
    const trailCanvas = document.getElementById('cursor-canvas');
    let stardustTrail = null;
    if (trailCanvas) {
      const ctx = trailCanvas.getContext('2d');
      const particles = [];
      const palette = ['#f5efe2', '#38bdf8', '#10b981', '#fde047', '#ffffff'];

      function resizeTrail() {
        trailCanvas.width = window.innerWidth;
        trailCanvas.height = window.innerHeight;
      }
      resizeTrail();
      window.addEventListener('resize', resizeTrail);

      stardustTrail = {
        spawn(x, y, vx, vy) {
          const speed = Math.hypot(vx, vy);
          const count = Math.min(Math.floor(speed * 0.35) + 1, 4);
          for (let i = 0; i < count; i++) {
            particles.push({
              x: x + (Math.random() - 0.5) * 6,
              y: y + (Math.random() - 0.5) * 6,
              vx: (Math.random() - 0.5) * 1.4 + vx * 0.08,
              vy: (Math.random() - 0.5) * 1.4 - 0.5 + vy * 0.08,
              size: Math.random() * 2.2 + 0.8,
              color: palette[Math.floor(Math.random() * palette.length)],
              life: 1.0,
              decay: Math.random() * 0.025 + 0.02
            });
          }
        },
        render() {
          ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;

            if (p.life <= 0) {
              particles.splice(i, 1);
              continue;
            }

            ctx.save();
            ctx.globalAlpha = p.life * 0.85;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      };
    }

    // 3. Elastic Velocity-Stretched Cursor Follower & Ambient Glow
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    const glow = document.getElementById('cursor-glow');

    let mouseClientX = window.innerWidth / 2;
    let mouseClientY = window.innerHeight / 2;
    let prevClientX = mouseClientX;
    let prevClientY = mouseClientY;
    let ringX = mouseClientX;
    let ringY = mouseClientY;
    let glowX = mouseClientX;
    let glowY = mouseClientY;
    let cursorVx = 0;
    let cursorVy = 0;

    window.addEventListener('mousemove', (e) => {
      mouseClientX = e.clientX;
      mouseClientY = e.clientY;

      cursorVx = mouseClientX - prevClientX;
      cursorVy = mouseClientY - prevClientY;
      prevClientX = mouseClientX;
      prevClientY = mouseClientY;

      if (dot) {
        dot.style.left = `${mouseClientX}px`;
        dot.style.top = `${mouseClientY}px`;
      }

      // Spawn stardust sparks on cursor movement
      if (stardustTrail && (Math.abs(cursorVx) > 0.5 || Math.abs(cursorVy) > 0.5)) {
        stardustTrail.spawn(mouseClientX, mouseClientY, cursorVx, cursorVy);
      }
    });

    // Click Ripple Animation
    window.addEventListener('mousedown', (e) => {
      const ripple = document.createElement('div');
      ripple.className = 'cursor-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });

    function updateCursorPhysics() {
      // Smooth interpolation for ring & glow
      const dx = mouseClientX - ringX;
      const dy = mouseClientY - ringY;
      ringX += dx * 0.22;
      ringY += dy * 0.22;

      glowX += (mouseClientX - glowX) * 0.12;
      glowY += (mouseClientY - glowY) * 0.12;

      if (glow) {
        glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
      }

      if (ring) {
        // Calculate velocity stretch & rotation angle
        const speed = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        const stretch = Math.min(speed * 0.016, 0.55);
        const scaleX = 1 + stretch;
        const scaleY = 1 / (1 + stretch * 0.7);

        ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%) rotate(${angle}rad) scale(${scaleX}, ${scaleY})`;
      }

      if (stardustTrail) {
        stardustTrail.render();
      }

      requestAnimationFrame(updateCursorPhysics);
    }
    requestAnimationFrame(updateCursorPhysics);

    // Active ring state on clickable elements
    document.querySelectorAll('a, button, input, textarea, .project-card, .skill-card, .quick-pill, .filter-btn').forEach((el) => {
      el.addEventListener('mouseenter', () => ring && ring.classList.add('active'));
      el.addEventListener('mouseleave', () => ring && ring.classList.remove('active'));
    });

    // 4. Interactive Card Spotlight & 3D Parallax Tilt on Cursor Move
    const interactiveCards = document.querySelectorAll(
      '.project-card, .skill-card, .about-stats-card, .contact-method-card, .contact-form, .soft-badge, .journey-col'
    );

    interactiveCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        // Subtle 3D tilt calculation
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const tiltX = ((y - centerY) / centerY) * -4;
        const tiltY = ((x - centerX) / centerX) * 4;

        if (card.classList.contains('project-card') || card.classList.contains('skill-card')) {
          card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-5px)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--mouse-x', `-500px`);
        card.style.setProperty('--mouse-y', `-500px`);
        if (card.classList.contains('project-card') || card.classList.contains('skill-card')) {
          card.style.transform = '';
        }
      });
    });

    // 5. Audio Sound Toggle Button
    const soundBtn = document.getElementById('sound-btn');
    ambientSynth = new AmbientSynthesizer();

    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const isPlaying = ambientSynth.toggle();
        soundBtn.setAttribute('aria-pressed', String(isPlaying));
        showToast(isPlaying ? 'Ambient sound activated' : 'Ambient sound muted');
      });
    }

    // 4. Hero CTA Hover Transition (Fernhollow flower dispersion effect)
    const goBtn = document.getElementById('go-btn');
    if (goBtn) {
      goBtn.addEventListener('pointerenter', startHoverTransition);
      goBtn.addEventListener('pointerleave', stopHoverTransition);
    }

    // 5. Project Filtering Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category') || '';
          if (filter === 'all' || category.includes(filter)) {
            card.style.display = 'flex';
            card.style.animation = 'fadeIn 0.4s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // 6. Project Architecture Details Modal
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    document.querySelectorAll('.view-details-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectId = btn.getAttribute('data-project');
        const data = PROJECTS_DATA[projectId];

        if (data && modal && modalBody) {
          modalBody.innerHTML = `
            <div class="modal-category">${data.badge}</div>
            <h2>${data.title}</h2>
            <p>${data.summary}</p>
            
            <div class="modal-section-title">CHALLENGE & PROBLEM STATEMENT</div>
            <p>${data.problem}</p>

            <div class="modal-section-title">SYSTEM ARCHITECTURE & METHODOLOGY</div>
            <p>${data.architecture}</p>

            <div class="modal-section-title">CORE TECHNOLOGIES & LIBRARIES</div>
            <div class="modal-pills">
              ${data.techStack.map((tech) => `<span class="modal-pill">${tech}</span>`).join('')}
            </div>
            ${data.liveUrl ? `
              <div class="modal-cta-row">
                <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill modal-live-cta">
                  <span>🚀 Open Live Application</span>
                  <i data-lucide="external-link"></i>
                </a>
              </div>
            ` : ''}
          `;

          modal.classList.add('open');
          modal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
          if (window.lucide) window.lucide.createIcons();
        }
      });
    });

    // Touch/click directly on cards with live URLs (e.g., AI GPT)
    document.querySelectorAll('.project-card[data-live-url]').forEach((card) => {
      card.addEventListener('click', (e) => {
        // Prevent trigger if clicking on the view-details-btn
        if (e.target.closest('.view-details-btn')) return;
        const liveUrl = card.getAttribute('data-live-url');
        if (liveUrl) {
          window.open(liveUrl, '_blank', 'noopener,noreferrer');
        }
      });
    });

    function closeModal() {
      if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // 7. Copy to Clipboard Functionality
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const textToCopy = btn.getAttribute('data-copy');
        if (textToCopy) {
          navigator.clipboard.writeText(textToCopy).then(() => {
            showToast(`Copied to clipboard: ${textToCopy}`);
          }).catch(() => {
            showToast('Unable to copy automatically');
          });
        }
      });
    });

    // 8. Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('form-submit-btn');
        const name = document.getElementById('form-name').value;
        const email = document.getElementById('form-email').value;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span>Transmitting...</span>`;
        }

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<span>Transmit Message</span> <i data-lucide="arrow-right"></i>`;
            if (window.lucide) window.lucide.createIcons();
          }

          if (formStatus) {
            formStatus.innerHTML = `<span style="color: var(--accent-emerald);">Message sent successfully. Thank you, ${name}!</span>`;
          }

          showToast(`Message transmitted to Pranav S!`);
          contactForm.reset();

          setTimeout(() => {
            if (formStatus) formStatus.innerHTML = '';
          }, 6000);
        }, 1000);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 5. HELPER UTILITIES
  // --------------------------------------------------------------------------
  function showToast(message) {
    const container = document.getElementById('toast');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // --------------------------------------------------------------------------
  // BOOTSTRAP INITIALIZATION
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initValley();
    setupUI();
  });
})();
