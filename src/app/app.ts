import { Component, signal, HostListener, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Skill {
  name: string;
  level: number;
  category: string;
  colorClass: string;
  borderClass: string;
  icon: string;
  description: string;
}

interface Project {
  title: string;
  description: string;
  tech: string[];
  details: string[];
  icon: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  @ViewChild('heroCanvas') heroCanvas!: ElementRef<HTMLCanvasElement>;
  protected readonly title = signal('Nimisha Dabhi - Portfolio');

  // Navigation and Layout State
  protected readonly activeSection = signal<string>('hero');
  protected readonly cursorEnabled = signal<boolean>(true);
  protected readonly cursorX = signal<number>(0);
  protected readonly cursorY = signal<number>(0);
  protected readonly dotX = signal<number>(0);
  protected readonly dotY = signal<number>(0);
  protected readonly hoverActive = signal<boolean>(false);
  protected readonly mobileMenuOpen = signal<boolean>(false);

  // Resume Download Simulation
  protected readonly downloadComplete = signal<boolean>(false);

  // Experience Data
  protected readonly experiences = [
    {
      role: 'Software Engineer',
      company: 'AliteProjects',
      location: 'Vadodara, Gujarat',
      duration: 'April 2026 - July 2026',
      description: 'Focusing on building high-performance frontend architectures, dynamic user interfaces, and responsive web applications. Leading client engagements, creating modular component libraries, and optimizing build pipelines with Angular and Tailwind CSS.'
    },
    {
      role: 'JR WEB Developer',
      company: 'TechInfoPlace',
      location: 'Vadodara, Gujarat',
      duration: 'Aug 2022 - April 2026',
      description: 'Developed responsive layouts, custom WordPress themes, and interactive dashboard modules. Maintained high-performance client portals, integrated state-management solutions, and designed clean interfaces using Angular and CSS/Bootstrap/Tailwind.'
    },
    {
      role: 'Software Developer',
      company: 'Garima Solutions',
      location: 'Vadodara, Gujarat',
      duration: 'Aug 2019 - May 2020',
      description: 'Worked on enterprise web applications built with C# and ASP.NET MVC. Crafted custom features using JavaScript, HTML, CSS, Bootstrap, and basic Angular integrations. Managed databases and API configurations.'
    }
  ];

  // Full Resume Projects Listing
  protected readonly projects: Project[] = [
    {
      title: 'Solution Union',
      description: 'Worked on the Backup Unlimited page of the Solution Union project. Implemented a range slider to dynamically increase or decrease pricing values. Designed responsive tables and used cards to display information about various cloud services.',
      tech: ['Angular', 'Tailwind CSS', 'Responsive Tables', 'Range Sliders'],
      details: [
        'Designed responsive cloud comparison tables',
        'Implemented pricing range sliders with real-time feedback',
        'Built modern services presentation cards'
      ],
      icon: '☁️'
    },
    {
      title: 'E-Planner-Project',
      description: 'E-planner-pro is an intuitive and efficient scheduling application designed to streamline your daily activities and meetings. Smart Planner utilizes advanced algorithms to suggest optimal meeting times based on the availability of participants, priorities, and deadlines.',
      tech: ['Angular', 'TypeScript', 'Scheduling Algorithms', 'Bootstrap'],
      details: [
        'Optimized daily schedule suggestions using search algorithms',
        'Streamlined scheduling UI for meetings and activity sorting',
        'Handled participant availability, priority, and deadline checks'
      ],
      icon: '📅'
    },
    {
      title: 'ITPortal',
      description: 'ITPortal is a centralized platform designed to streamline internal IT operations and user interactions within an organization. As a product, it provides various modules for asset management, user support, service request handling, and reporting. The platform enables employees to raise IT-related requests, track their status, and access support documentation, while administrators can manage workflows, assign tasks, and monitor performance.',
      tech: ['Angular', 'Angular Material', 'Docker', 'Firebase'],
      details: [
        'Built asset management and service request modules',
        'Configured user support ticketing and status tracking',
        'Developed admin dashboard for workflow and performance monitoring'
      ],
      icon: '🛡️'
    },
    {
      title: 'Quibble',
      description: 'Quibble is an online publishing platform that allows authors to upload and share their books for free. The platform includes a monetization system where authors earn revenue based on user engagement (views/readership). It is designed to support and promote new writers by providing an accessible and cost-free publishing solution.',
      tech: ['Angular', 'Firebase', 'CSS Grid', 'Monetization API'],
      details: [
        'Developed writer uploading and online reading platform',
        'Implemented views-based content monetization engine',
        'Designed responsive reading interface for mobile and web readers'
      ],
      icon: '📖'
    },
    {
      title: 'Visitors',
      description: 'Visitor project is based on effective parking Management.',
      tech: ['JavaScript', 'HTML5/CSS3', 'Firebase Realtime DB'],
      details: [
        'Designed digital parking allocation logging',
        'Implemented guest entry/exit logging databases',
        'Simplified space management workflows'
      ],
      icon: '🚗'
    },
    {
      title: 'TechinfoplaceWebsite',
      description: 'A modern, highly optimized corporate website designed to showcase company services, client testimonials, case studies, and corporate portfolios.',
      tech: ['WordPress', 'PHP', 'Tailwind CSS', 'Figma'],
      details: [
        'Custom themed responsive corporate landing pages',
        'Integrated inquiry capture portals',
        'Optimized for search engines and performance benchmarks'
      ],
      icon: '🏢'
    }
  ];

  // Skills Matrix Data
  protected readonly skills: Skill[] = [
    { name: 'Angular', level: 95, category: 'Front-end', colorClass: 'from-red-500 to-rose-600', borderClass: 'hover:border-red-500/50', icon: '🅰️', description: 'Expert in standalone architectures, signals, dynamic templates, state management, custom directives, and component lifecycles.' },
    { name: 'TypeScript', level: 92, category: 'Front-end', colorClass: 'from-blue-500 to-indigo-600', borderClass: 'hover:border-blue-500/50', icon: '📘', description: 'Strong understanding of interfaces, structural typing, generics, decorators, and advanced compiler configurations.' },
    { name: 'Tailwind CSS', level: 95, category: 'Front-end', colorClass: 'from-cyan-400 to-teal-500', borderClass: 'hover:border-cyan-400/50', icon: '🎨', description: 'Advanced responsive design, layouts using grid/flexbox, custom `@theme` configuration, utility optimization, and dark-mode implementations.' },
    { name: 'Angular Material', level: 88, category: 'Front-end', colorClass: 'from-purple-500 to-indigo-500', borderClass: 'hover:border-purple-500/50', icon: '💎', description: 'Familiarity with themes, table design, dynamic dialogs, form controls, and customizing layout styles.' },
    { name: 'Bootstrap', level: 90, category: 'Front-end', colorClass: 'from-purple-600 to-indigo-700', borderClass: 'hover:border-purple-600/50', icon: '🥾', description: 'Grid layouts, utility classes, and custom Sass compiling for legacy systems.' },
    { name: 'HTML5 & CSS3', level: 95, category: 'Front-end', colorClass: 'from-orange-500 to-red-500', borderClass: 'hover:border-orange-500/50', icon: '📄', description: 'Semantic markup, CSS variables, flexbox, custom layouts, and fluid viewport media queries.' },
    { name: 'JavaScript & jQuery', level: 90, category: 'Front-end', colorClass: 'from-yellow-400 to-yellow-500', borderClass: 'hover:border-yellow-400/50', icon: '⚡', description: 'DOM manipulation, Event loops, Async/Await, AJAX integration, and legacy scripts modernization.' },
    { name: 'Figma & Canva', level: 85, category: 'CMS & Design', colorClass: 'from-pink-500 to-rose-500', borderClass: 'hover:border-pink-500/50', icon: '📐', description: 'UI/UX design prototyping, typography layouts, visual wireframing, assets export, and graphic design.' },
    { name: 'WordPress', level: 88, category: 'CMS & Design', colorClass: 'from-blue-600 to-sky-600', borderClass: 'hover:border-blue-600/50', icon: '📝', description: 'Custom themes development, block editors, ACF integration, site builders, and plugins config.' },
    { name: 'Git & Pre-commit', level: 92, category: 'Dev Tools', colorClass: 'from-orange-600 to-red-600', borderClass: 'hover:border-orange-600/50', icon: '🐙', description: 'Branch management, merge conflict resolution, pre-commit hooks setup, lint-staged, and Git workflows.' },
    { name: 'Docker', level: 80, category: 'Dev Tools', colorClass: 'from-sky-500 to-blue-500', borderClass: 'hover:border-sky-500/50', icon: '🐳', description: 'Creating Dockerfiles, containerizing single-page applications, and orchestrating standard dev environments.' },
    { name: 'Firebase', level: 85, category: 'Dev Tools', colorClass: 'from-amber-500 to-orange-500', borderClass: 'hover:border-amber-500/50', icon: '🔥', description: 'Hosting deployment, Realtime database integration, firestore security rules, and user auth.' }
  ];

  protected readonly selectedSkill = signal<Skill | null>(null);

  // Contact Form State
  protected readonly contactName = signal<string>('');
  protected readonly contactEmail = signal<string>('');
  protected readonly contactMessage = signal<string>('');
  protected readonly formStatus = signal<'idle' | 'sending' | 'success' | 'error'>('idle');
  
  // Replace this with your actual Formspree Form ID (e.g. 'xoqgkywe') once you register at formspree.io
  protected readonly formspreeId = signal<string>('mdaqjjkd');

  // Lifecycles & Animation initialization
  ngAfterViewInit() {
    this.initParticleBackground();
    this.initCursorFollower();
    this.initScrollSpy();
    
    // Select first skill by default
    this.selectedSkill.set(this.skills[0]);
  }

  // Particle System Implementation (Interactive Wow Animation)
  private initParticleBackground() {
    const canvas = this.heroCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 14000);
      const colors = ['rgba(99, 102, 241, 0.45)', 'rgba(168, 85, 247, 0.45)', 'rgba(34, 211, 238, 0.45)'];
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 2 + 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    let mouse = { x: -9999, y: -9999, radius: 110 };

    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      
      for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 1;
        particles.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2 + 1,
          color: 'rgba(255, 255, 255, 0.7)'
        });
        
        if (particles.length > 200) {
          particles.shift();
        }
      }
    });

    resizeCanvas();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const forceX = (dx / dist) * force * 1.5;
          const forceY = (dy / dist) * force * 1.5;
          p.x += forceX;
          p.y += forceY;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const ldx = p.x - p2.x;
          const ldy = p.y - p2.y;
          const ldist = Math.sqrt(ldx * ldx + ldy * ldy);
          
          if (ldist < 80) {
            const alpha = (80 - ldist) / 80 * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();
  }

  // Smooth custom cursor trail calculations
  private initCursorFollower() {
    window.addEventListener('mousemove', (e) => {
      this.cursorX.set(e.clientX);
      this.cursorY.set(e.clientY);
    });

    window.addEventListener('mouseover', (e) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'INPUT' || 
        target.tagName === 'SELECT' || 
        target.closest('.interactive-card')
      ) {
        this.hoverActive.set(true);
      } else {
        this.hoverActive.set(false);
      }
    });

    const updateTrail = () => {
      const targetX = this.cursorX();
      const targetY = this.cursorY();
      const currentX = this.dotX();
      const currentY = this.dotY();
      
      const nextX = currentX + (targetX - currentX) * 0.15;
      const nextY = currentY + (targetY - currentY) * 0.15;
      
      this.dotX.set(nextX);
      this.dotY.set(nextY);
      
      requestAnimationFrame(updateTrail);
    };
    
    requestAnimationFrame(updateTrail);
  }

  // Scrollspy for active navigation links
  private initScrollSpy() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        });
      },
      { threshold: 0.35, rootMargin: '-10% 0px -40% 0px' }
    );

    setTimeout(() => {
      ['hero', 'about', 'skills', 'experience', 'projects', 'contact'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 500);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const progress = document.getElementById('scroll-progress');
    if (progress) {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progress.style.width = scrolled + '%';
    }
  }

  // Event handlers
  protected selectSkill(skill: Skill) {
    this.selectedSkill.set(skill);
  }

  protected handleContactSubmit(e: Event) {
    e.preventDefault();
    const name = this.contactName().trim();
    const email = this.contactEmail().trim();
    const message = this.contactMessage().trim();
    
    if (!name || !email || !message) {
      this.formStatus.set('error');
      return;
    }

    this.formStatus.set('sending');

    // If Formspree ID is still the default placeholder, fallback to demo simulation
    if (this.formspreeId() === 'your-formspree-id') {
      console.warn('Formspree ID is not configured. Falling back to simulated submission.');
      setTimeout(() => {
        this.formStatus.set('success');
        this.contactName.set('');
        this.contactEmail.set('');
        this.contactMessage.set('');
      }, 1500);
      return;
    }

    // Real Formspree submission POST request
    fetch(`https://formspree.io/f/${this.formspreeId()}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message
      })
    })
    .then(response => {
      if (response.ok) {
        this.formStatus.set('success');
        this.contactName.set('');
        this.contactEmail.set('');
        this.contactMessage.set('');
      } else {
        this.formStatus.set('error');
      }
    })
    .catch(error => {
      console.error('Formspree submission error:', error);
      this.formStatus.set('error');
    });
  }

  protected toggleMobileMenu() {
    this.mobileMenuOpen.update(val => !val);
  }

  protected closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }

  protected triggerResumeDownload() {
    this.downloadComplete.set(true);
    setTimeout(() => {
      const a = document.createElement('a');
      a.href = 'Nimisha_Dabhi_Resume.pdf';
      a.download = 'Nimisha_Dabhi_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }, 600);

    setTimeout(() => {
      this.downloadComplete.set(false);
    }, 4000);
  }
}
