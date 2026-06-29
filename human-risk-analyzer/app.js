const questions = window.questions;

// State Variables
let currentQuestionIndex = 0;
const userAnswers = [];
let activeQuestions = [];
let userName = '';
let userAge = '';
let computedRiskScore = 0;
let computedRiskTier = '';

// DOM Elements
const introScreen = document.getElementById('intro-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const btnStart = document.getElementById('btn-start');
const btnRestart = document.getElementById('btn-restart');
const btnDownload = document.getElementById('btn-download');

const inputName = document.getElementById('user-name');
const inputAge = document.getElementById('user-age');
const formError = document.getElementById('form-error');

const categoryBadge = document.getElementById('category-badge');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const questionTitle = document.getElementById('question-title');
const optionsContainer = document.getElementById('options-container');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnNextText = document.getElementById('btn-next-text');
const btnNextIcon = document.getElementById('btn-next-icon');

const resultsTitle = document.getElementById('results-title');
const resultsSubtitle = document.getElementById('results-subtitle');

const gaugeFill = document.getElementById('gauge-fill-circle');
const riskScoreValue = document.getElementById('risk-score-value');
const riskTierBadge = document.getElementById('risk-tier-badge');
const riskTierDescription = document.getElementById('risk-tier-description');

const risksListContainer = document.getElementById('risks-list-container');
const recommendationsContainer = document.getElementById('recommendations-container');

// Fisher-Yates array shuffling utility
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Start Quiz Action
btnStart.addEventListener('click', () => {
  const nameVal = inputName.value.trim();
  const ageVal = parseInt(inputAge.value.trim(), 10);

  let isValid = true;
  
  // Validate name
  if (!nameVal) {
    inputName.classList.add('invalid');
    isValid = false;
  } else {
    inputName.classList.remove('invalid');
  }

  // Validate age
  if (isNaN(ageVal) || ageVal < 1 || ageVal > 120) {
    inputAge.classList.add('invalid');
    isValid = false;
  } else {
    inputAge.classList.remove('invalid');
  }

  if (!isValid) {
    formError.style.display = 'block';
    return;
  }

  // Clear errors & save state
  formError.style.display = 'none';
  userName = nameVal;
  userAge = ageVal;

  // Shuffle questions and their choices
  activeQuestions = shuffleArray(questions).map(q => {
    return {
      ...q,
      options: shuffleArray(q.options)
    };
  });

  introScreen.style.display = 'none';
  quizScreen.style.display = 'block';
  loadQuestion(0);
});

// Restart Quiz Action
btnRestart.addEventListener('click', () => {
  currentQuestionIndex = 0;
  userAnswers.length = 0;
  activeQuestions = [];
  userName = '';
  userAge = '';
  
  // Reset inputs & error states
  inputName.value = '';
  inputAge.value = '';
  inputName.classList.remove('invalid');
  inputAge.classList.remove('invalid');
  formError.style.display = 'none';

  resultsScreen.style.display = 'none';
  introScreen.style.display = 'block';
  
  // Reset gauge styles
  gaugeFill.style.strokeDashoffset = '565.48';
});

// Load a single scenario card
function loadQuestion(index) {
  currentQuestionIndex = index;
  const currentQuestion = activeQuestions[index];
  
  categoryBadge.textContent = currentQuestion.category;
  const currentNum = String(index + 1).padStart(2, '0');
  const totalNum = String(activeQuestions.length).padStart(2, '0');
  progressText.textContent = `${currentNum}/${totalNum}`;
  
  // Progress Bar update
  const progressPercent = ((index + 1) / activeQuestions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  // Title Update
  questionTitle.textContent = currentQuestion.text;

  // Clear options and render
  optionsContainer.innerHTML = '';
  currentQuestion.options.forEach((option, optIndex) => {
    const optionItem = document.createElement('div');
    optionItem.className = 'option-item';

    const inputId = `opt-${index}-${optIndex}`;
    const isChecked = userAnswers[index] && userAnswers[index].text === option.text;
    
    optionItem.innerHTML = `
      <input type="radio" name="scenario-option" id="${inputId}" class="option-input" value="${optIndex}" ${isChecked ? 'checked' : ''}>
      <label for="${inputId}" class="option-card">
        <span class="option-badge">${String.fromCharCode(65 + optIndex)}</span>
        <span class="option-text">${escapeHTML(option.text)}</span>
        <span class="custom-radio"></span>
      </label>
    `;

    // Event listener to record answer and enable Next button
    const input = optionItem.querySelector('input');
    input.addEventListener('change', () => {
      userAnswers[index] = option;
      btnNext.disabled = false;
    });

    optionsContainer.appendChild(optionItem);
  });

  // Manage navigation button states
  if (index === 0) {
    btnPrev.style.visibility = 'hidden';
  } else {
    btnPrev.style.visibility = 'visible';
  }

  if (userAnswers[index]) {
    btnNext.disabled = false;
  } else {
    btnNext.disabled = true;
  }

  // Next vs Submit button styling
  if (index === activeQuestions.length - 1) {
    btnNextText.textContent = 'SUBMIT AUDIT';
    btnNextIcon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="feather feather-shield">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    `;
  } else {
    btnNextText.textContent = 'NEXT';
    btnNextIcon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    `;
  }
}

// Navigation event listeners
btnPrev.addEventListener('click', () => {
  if (currentQuestionIndex > 0) {
    loadQuestion(currentQuestionIndex - 1);
  }
});

btnNext.addEventListener('click', () => {
  if (currentQuestionIndex < activeQuestions.length - 1) {
    loadQuestion(currentQuestionIndex + 1);
  } else {
    showResults();
  }
});

// Compute score, render charts, build checklists
function showResults() {
  quizScreen.style.display = 'none';
  resultsScreen.style.display = 'block';

  // Customize result header with name and age
  resultsTitle.textContent = `YOUR CYBER SECURITY PROFILE, ${userName.toUpperCase()}`;
  resultsSubtitle.textContent = `Security Assessment Summary for ${userName} (${userAge} years old)`;

  // 1. Calculate Risk Score
  let totalUserPoints = 0;
  let totalMaxPoints = 0;

  // Compute maximum points per question dynamically
  activeQuestions.forEach((q, idx) => {
    const maxPointsForQuestion = Math.max(...q.options.map(o => o.riskPoints));
    totalMaxPoints += maxPointsForQuestion;
    
    const userChoice = userAnswers[idx];
    totalUserPoints += userChoice.riskPoints;
  });

  const riskPercentage = Math.round((totalUserPoints / totalMaxPoints) * 100);

  // 2. Animate Circle Gauge & Text Ticking
  animateGauge(riskPercentage);

  // 3. Render Risk Tier & Description
  updateRiskTier(riskPercentage);

  // 4. Render Category Radar Chart
  renderRadarChart(userAnswers);

  // 5. Populate Risks & Action Plan Recommendations
  populateVulnerabilitiesAndActions(userAnswers);

  // Save values for PDF generation
  computedRiskScore = riskPercentage;
  computedRiskTier = computedRiskTier || riskTierBadge.textContent || 'Low Risk';
}

// Tick-up animated gauge
function animateGauge(targetScore) {
  // Set stroke color based on score
  let color = 'var(--color-low)';
  if (targetScore >= 25 && targetScore < 50) {
    color = 'var(--color-medium)';
  } else if (targetScore >= 50 && targetScore < 75) {
    color = 'var(--color-high)';
  } else if (targetScore >= 75) {
    color = 'var(--color-critical)';
  }
  
  gaugeFill.style.stroke = color;

  // SVG Circumference calculation: 2 * Math.PI * r (r=90) = ~565.48
  const circumference = 565.48;
  const strokeOffset = circumference - (circumference * targetScore / 100);
  
  // Set fill offset (triggers CSS transition)
  gaugeFill.style.strokeDashoffset = strokeOffset;

  // Numerical counter tick animation
  let currentNum = 0;
  const duration = 1500; // ms
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out quad formula
    const easeProgress = progress * (2 - progress);
    currentNum = Math.round(easeProgress * targetScore);
    
    riskScoreValue.innerHTML = `${currentNum}<span class="risk-percent-symbol">%</span>`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }
  requestAnimationFrame(tick);
}

// Select risk tier content
function updateRiskTier(score) {
  // Clear existing classes
  riskTierBadge.className = 'risk-tier-badge';
  
  if (score < 25) {
    riskTierBadge.classList.add('tier-low');
    riskTierBadge.textContent = 'Low Risk';
    computedRiskTier = 'Low Risk';
    riskTierDescription.textContent = 'Excellent security practices! You are a "Human Firewall". You exhibit strong skepticism and secure habits.';
  } else if (score >= 25 && score < 50) {
    riskTierBadge.classList.add('tier-medium');
    riskTierBadge.textContent = 'Moderate Risk';
    computedRiskTier = 'Moderate Risk';
    riskTierDescription.textContent = 'You have decent baseline defenses but minor gaps exist in credential protection or network hygiene.';
  } else if (score >= 50 && score < 75) {
    riskTierBadge.classList.add('tier-high');
    riskTierBadge.textContent = 'High Risk';
    computedRiskTier = 'High Risk';
    riskTierDescription.textContent = 'Your daily habits expose you to potential credentials theft or device compromises. Mitigation is highly advised.';
  } else {
    riskTierBadge.classList.add('tier-critical');
    riskTierBadge.textContent = 'Critical Risk';
    computedRiskTier = 'Critical Risk';
    riskTierDescription.textContent = 'WARNING: High probability of security compromise. Weak password controls, public Wi-Fi exposure, and update delays leave you vulnerable.';
  }
}

// Render dynamic custom radar chart on HTML5 Canvas
function renderRadarChart(answers) {
  const canvas = document.getElementById('radarChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  // Setup High-DPI canvas backing
  const dpr = window.devicePixelRatio || 1;
  const size = 250;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.scale(dpr, dpr);

  const cx = size / 2;
  const cy = size / 2;
  const radius = 75;

  // Define our 4 categories mapping to 4 compass directions
  const categories = [
    { name: "Credentials", key: "Credentials & Auth", angle: -Math.PI / 2 },
    { name: "Social Eng", key: "Social Engineering", angle: 0 },
    { name: "Network/Web", key: "Network & Web", angle: Math.PI / 2 },
    { name: "Device/Data", key: "Device & Data", angle: Math.PI }
  ];

  // Calculate scores per category
  const scores = {};
  categories.forEach(cat => {
    scores[cat.key] = { user: 0, max: 0 };
  });

  activeQuestions.forEach((q, idx) => {
    const userChoice = answers[idx];
    const maxPointsForQuestion = Math.max(...q.options.map(o => o.riskPoints));
    
    if (scores[q.category]) {
      scores[q.category].user += userChoice.riskPoints;
      scores[q.category].max += maxPointsForQuestion;
    }
  });

  // Calculate coordinates
  categories.forEach(cat => {
    const scoreData = scores[cat.key];
    const percentage = scoreData.max > 0 ? (scoreData.user / scoreData.max) : 0;
    cat.value = percentage; // 0.0 to 1.0
  });

  // Clear Canvas
  ctx.clearRect(0, 0, size, size);

  // 1. Draw Concentric Grid Rings (representing 25%, 50%, 75%, 100%)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  [0.25, 0.5, 0.75, 1.0].forEach(factor => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius * factor, 0, 2 * Math.PI);
    ctx.stroke();
  });

  // 2. Draw Cross Axis Lines
  ctx.beginPath();
  // Up-Down line
  ctx.moveTo(cx, cy - radius);
  ctx.lineTo(cx, cy + radius);
  // Left-Right line
  ctx.moveTo(cx - radius, cy);
  ctx.lineTo(cx + radius, cy);
  ctx.stroke();

  // 3. Draw Outer Labels
  ctx.fillStyle = '#94a3b8'; // text-secondary
  ctx.font = 'bold 10px "Outfit", sans-serif';
  
  categories.forEach(cat => {
    const textRadius = radius + 15;
    const tx = cx + Math.cos(cat.angle) * textRadius;
    const ty = cy + Math.sin(cat.angle) * textRadius;

    // Align text cleanly depending on hemisphere
    if (cat.angle === -Math.PI / 2) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
    } else if (cat.angle === 0) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
    } else if (cat.angle === Math.PI / 2) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
    } else if (cat.angle === Math.PI) {
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
    }
    ctx.fillText(cat.name, tx, ty);
  });

  // 4. Draw User Threat Score Shape
  const points = categories.map(cat => {
    // Math logic: x = cx + cos(angle) * r * value
    // Note: minimum value of 0.1 to keep shape visible even at 0%
    const val = Math.max(cat.value, 0.05); 
    return {
      x: cx + Math.cos(cat.angle) * radius * val,
      y: cy + Math.sin(cat.angle) * radius * val
    };
  });

  // Draw Filled Area
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.forEach((p, idx) => {
    if (idx > 0) ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();

  // Color gradient for the threat area (Purple transparent fill)
  ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
  ctx.fill();
  ctx.strokeStyle = '#a855f7'; // Purple border
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 5. Draw Glowing Vertices
  points.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, 2 * Math.PI);
    ctx.fillStyle = '#0ea5e9'; // Cyan glowing node dots
    ctx.shadowBlur = 6;
    ctx.shadowColor = '#0ea5e9';
    ctx.fill();
    ctx.shadowBlur = 0; // reset shadow
  });

  // 6. Draw Pillar Metrics list beside the chart
  const metricsContainer = document.getElementById('pillar-metrics-container');
  if (metricsContainer) {
    metricsContainer.innerHTML = '';
    categories.forEach(cat => {
      const scoreData = scores[cat.key];
      const percentage = scoreData.max > 0 ? Math.round((scoreData.user / scoreData.max) * 100) : 0;
      
      let colorClass = 'meter-low';
      if (percentage >= 25 && percentage < 50) colorClass = 'meter-medium';
      else if (percentage >= 50 && percentage < 75) colorClass = 'meter-high';
      else if (percentage >= 75) colorClass = 'meter-critical';
      
      const meterItem = document.createElement('div');
      meterItem.className = 'pillar-meter-item';
      meterItem.innerHTML = `
        <div class="pillar-meter-info">
          <span class="pillar-meter-name">${cat.key}</span>
          <span class="pillar-meter-percentage">${percentage}% Risk</span>
        </div>
        <div class="pillar-meter-track">
          <div class="pillar-meter-fill ${colorClass}" style="width: 0%"></div>
        </div>
      `;
      metricsContainer.appendChild(meterItem);
      
      // Trigger width transition
      setTimeout(() => {
        const fill = meterItem.querySelector('.pillar-meter-fill');
        if (fill) fill.style.width = `${percentage}%`;
      }, 50);
    });
  }
}

// Render dynamic checklists & accordions based on high-risk responses
function populateVulnerabilitiesAndActions(answers) {
  risksListContainer.innerHTML = '';
  recommendationsContainer.innerHTML = '';

  const highRiskAnswers = answers.filter(ans => ans.riskPoints > 0);

  if (highRiskAnswers.length === 0) {
    // Perfect Score: Render human firewall state
    risksListContainer.innerHTML = `
      <div class="success-message">
        <div class="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h4>No Critical Risks Identified</h4>
        <p>Your cyber practices are top-tier. Keep staying updated with security alerts.</p>
      </div>
    `;
    
    recommendationsContainer.innerHTML = `
      <div class="success-message">
        <h4>Perfect Shield Active</h4>
        <p>No actionable items required. Recheck quarterly to confirm habits are consistent.</p>
      </div>
    `;
    return;
  }

  // Populate Vulnerabilities List
  highRiskAnswers.forEach(ans => {
    const riskBadge = document.createElement('div');
    riskBadge.className = 'risk-badge-item';
    riskBadge.innerHTML = `
      <span class="risk-badge-dot"></span>
      <span class="risk-badge-text">${escapeHTML(ans.riskLabel)}</span>
    `;
    risksListContainer.appendChild(riskBadge);

    // Populate Accordion Recommendations
    const accordionItem = document.createElement('div');
    accordionItem.className = 'accordion-item';
    
    // Create random IDs for accordion structure
    const randId = `rec-${Math.random().toString(36).substr(2, 9)}`;

    accordionItem.innerHTML = `
      <div class="accordion-header" id="header-${randId}">
        <div class="accordion-title-wrapper">
          <span class="accordion-icon-check">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
          </span>
          <span class="accordion-title">${escapeHTML(ans.riskLabel)}</span>
        </div>
        <span class="accordion-chevron">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </span>
      </div>
      <div class="accordion-content" id="content-${randId}">
        <p>${escapeHTML(ans.recommendation)}</p>
      </div>
    `;

    // Event listener to open/close accordion
    const header = accordionItem.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      // Toggle active class
      const isActive = accordionItem.classList.contains('active');
      
      // Optional: close other accordions first (accordion style)
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
      });

      if (!isActive) {
        accordionItem.classList.add('active');
      }
    });

    recommendationsContainer.appendChild(accordionItem);
  });
}

// Simple HTML escaping helper to prevent XSS
function escapeHTML(str) {
  if (!str) return '';
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Background Particle Network Animation
function initBackgroundParticles() {
  const canvas = document.getElementById('cyber-bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = 45;
  const connectionDistance = 120;

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.radius = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.4 + 0.1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(14, 165, 233, ${this.alpha})`;
      ctx.fill();
    }
  }

  // Init particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw connections
    ctx.lineWidth = 0.8;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  animate();
}

// Start background animations
initBackgroundParticles();

// Download PDF Action
btnDownload.addEventListener('click', () => {
  generatePDF();
});

// PDF Generation & Encryption Logic
function generatePDF() {
  const { jsPDF } = window.jspdf;
  
  // Initialize jsPDF with password encryption using the user's age
  const doc = new jsPDF({
    encryption: {
      userPassword: String(userAge),
      ownerPassword: 'bhc_studioz_owner_password',
      userPermissions: ['print', 'copy']
    }
  });

  // Theme Palette
  const navy = [15, 23, 42];        // `#0f172a` (Slate-900 / Deep Slate)
  const blue = [14, 165, 233];      // `#0ea5e9` (Sky Blue Accent)
  const darkGray = [30, 41, 59];    // `#1e293b` (Slate-800 / Text primary)
  const lightGray = [100, 116, 139];  // `#64748b` (Slate-500 / Text secondary)
  const borderGray = [226, 232, 240]; // `#e2e8f0` (Slate-200 / Borders)
  const bgLight = [248, 250, 252];   // `#f8fafc` (Slate-50 / Alternating rows)
  
  // Risk Tier Color Codes
  const colorLow = [4, 120, 87];       // `#047857` (Forest Green)
  const colorMedium = [217, 119, 6];   // `#d97706` (Amber)
  const colorHigh = [234, 88, 12];     // `#ea580c` (Safety Orange)
  const colorCritical = [185, 28, 28]; // `#b91c1c` (Crimson)

  const bgLow = [240, 253, 250];       // `#f0fdfa` (Light Teal/Green)
  const bgMedium = [254, 243, 199];    // `#fef3c7` (Light Amber)
  const bgHigh = [255, 247, 237];      // `#fff7ed` (Light Orange)
  const bgCritical = [254, 242, 242];  // `#fef2f2` (Light Red)

  // Pick color matching risk score
  let riskColor = colorLow;
  let riskBg = bgLow;
  if (computedRiskScore >= 75) {
    riskColor = colorCritical;
    riskBg = bgCritical;
  } else if (computedRiskScore >= 50) {
    riskColor = colorHigh;
    riskBg = bgHigh;
  } else if (computedRiskScore >= 25) {
    riskColor = colorMedium;
    riskBg = bgMedium;
  }

  // Extract radar chart image data from canvas
  const canvas = document.getElementById('radarChart');
  let chartImgData = null;
  if (canvas) {
    chartImgData = canvas.toDataURL('image/png');
  }

  // Count user choice risk severities
  let secureCount = 0;
  let cautionCount = 0;
  let criticalCount = 0;

  activeQuestions.forEach((q, idx) => {
    const userChoice = userAnswers[idx];
    if (userChoice.riskPoints === 0) {
      secureCount++;
    } else if (userChoice.riskPoints === 10) {
      criticalCount++;
    } else {
      cautionCount++;
    }
  });

  // ==========================================
  // PAGE 1: EXECUTIVE RISK SUMMARY
  // ==========================================

  // 1. Brand Header Banner
  doc.setFillColor(navy[0], navy[1], navy[2]);
  doc.rect(0, 0, 210, 35, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(18);
  doc.text("HUMAN RISK AUDIT REPORT", 20, 18);
  
  doc.setFontSize(9);
  doc.setFont("Helvetica", "normal");
  doc.setTextColor(200, 200, 200);
  doc.text("POWERED BY BHC STUDIOZ  |  ENTERPRISE SECURITY DIAGNOSTICS", 20, 27);

  // 2. Metadata Cards (Subject Profile & Score Overview)
  // Left Card: Subject Details
  doc.setLineWidth(0.4);
  doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.roundedRect(20, 45, 80, 30, 2, 2, 'FD');
  
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("SUBJECT DETAILS", 25, 52);
  
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]); // High contrast text color
  doc.text(`Name: ${userName}`, 25, 59);
  doc.text(`Age: ${userAge} years old`, 25, 65);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 25, 71);

  // Right Card: Score Overview
  doc.setLineWidth(0.4);
  doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.roundedRect(110, 45, 80, 30, 2, 2, 'FD'); // Explicitly set draw/fill colors
  
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("ASSESSMENT OVERVIEW", 115, 52);
  
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]); // High contrast text color
  doc.text(`Risk Index: ${computedRiskScore}%`, 115, 59);
  doc.text(`Threat Level: ${(computedRiskTier || 'Low Risk').toUpperCase()}`, 115, 65);
  doc.text("Decryption Key: Input Age", 115, 71);

  // 3. Visual Threat Gauges Section
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text("Visual Security Diagnostics", 20, 88);

  // Left Circular Gauge Vector
  doc.setLineWidth(4);
  doc.setDrawColor(241, 245, 249); // grey track
  doc.circle(55, 120, 20, 'S');

  doc.setLineWidth(4.5);
  doc.setDrawColor(riskColor[0], riskColor[1], riskColor[2]);
  doc.circle(55, 120, 20, 'S');

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
  doc.text(`${computedRiskScore}%`, 55, 118, { align: "center" });

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.text("RISK INDEX", 55, 125, { align: "center" });

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text((computedRiskTier || 'Low Risk').toUpperCase(), 55, 133, { align: "center" });

  // Right Radar Chart Image
  if (chartImgData) {
    doc.addImage(chartImgData, 'PNG', 115, 93, 62, 62);
  }

  // Separator line
  doc.setLineWidth(0.3);
  doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
  doc.line(20, 160, 190, 160);

  // 4. Category Breakdown Table
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text("Vulnerability Pillar Breakdown", 20, 170);

  doc.setFillColor(241, 245, 249);
  doc.rect(20, 175, 170, 8, 'F');

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text("Pillar Category", 25, 180.5);
  doc.text("Max Points", 100, 180.5);
  doc.text("User Score", 135, 180.5);
  doc.text("Pillar Risk Level", 162, 180.5);

  const categories = [
    { name: "Credentials & Auth", key: "Credentials & Auth" },
    { name: "Social Engineering", key: "Social Engineering" },
    { name: "Network & Web", key: "Network & Web" },
    { name: "Device & Data", key: "Device & Data" }
  ];

  const scores = {};
  categories.forEach(cat => {
    scores[cat.key] = { user: 0, max: 0 };
  });

  activeQuestions.forEach((q, idx) => {
    const userChoice = userAnswers[idx];
    const maxPointsForQuestion = Math.max(...q.options.map(o => o.riskPoints));
    if (scores[q.category]) {
      scores[q.category].user += userChoice.riskPoints;
      scores[q.category].max += maxPointsForQuestion;
    }
  });

  let rowY = 183;
  categories.forEach((cat, idx) => {
    const scoreData = scores[cat.key];
    const percentage = scoreData.max > 0 ? Math.round((scoreData.user / scoreData.max) * 100) : 0;
    
    if (idx % 2 === 1) {
      doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
      doc.rect(20, rowY, 170, 8, 'F');
    }
    
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text(cat.name, 25, rowY + 5.5);
    doc.text(String(scoreData.max), 100, rowY + 5.5);
    doc.text(String(scoreData.user), 135, rowY + 5.5);
    
    let pColor = colorLow;
    if (percentage >= 75) pColor = colorCritical;
    else if (percentage >= 50) pColor = colorHigh;
    else if (percentage >= 25) pColor = colorMedium;

    doc.setTextColor(pColor[0], pColor[1], pColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.text(`${percentage}%`, 162, rowY + 5.5);
    
    rowY += 8;
    doc.setLineWidth(0.2);
    doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
    doc.line(20, rowY, 190, rowY);
  });

  // 5. Performance Metric Score counts box
  doc.setLineWidth(0.4);
  doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.roundedRect(20, 222, 170, 18, 2, 2, 'FD');

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(8.5);
  
  // Secure habits
  doc.setFillColor(colorLow[0], colorLow[1], colorLow[2]);
  doc.circle(30, 231, 1.8, 'F');
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text(`SECURE HABITS: ${secureCount}/10`, 35, 234);

  // Caution Alerts
  doc.setFillColor(colorMedium[0], colorMedium[1], colorMedium[2]);
  doc.circle(85, 231, 1.8, 'F');
  doc.text(`CAUTION ALERTS: ${cautionCount}/10`, 90, 234);

  // Critical Gaps
  doc.setFillColor(colorCritical[0], colorCritical[1], colorCritical[2]);
  doc.circle(142, 231, 1.8, 'F');
  doc.text(`CRITICAL GAPS: ${criticalCount}/10`, 147, 234);


  // ==========================================
  // PAGE 2: SECURITY POSTURE DIAGNOSTICS
  // ==========================================
  doc.addPage();
  
  // Page Header Strip
  doc.setFillColor(navy[0], navy[1], navy[2]);
  doc.rect(0, 0, 210, 15, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9);
  doc.text("HUMAN RISK AUDIT REPORT  |  SECURITY DIAGNOSTICS", 20, 9.5);

  let y = 25;

  // 1. Advantages callout card (Strengths)
  const strengths = [];
  activeQuestions.forEach((q, idx) => {
    const userChoice = userAnswers[idx];
    if (userChoice.riskPoints === 0) {
      strengths.push({
        category: q.category,
        label: userChoice.riskLabel
      });
    }
  });

  if (strengths.length > 0) {
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(navy[0], navy[1], navy[2]);
    doc.text("Security Posture Strengths (Advantages)", 20, y);
    y += 5;

    const strBoxY = y;
    let strengthLines = [];
    
    strengths.forEach(str => {
      strengthLines.push({
        category: str.category,
        text: `[${str.category}] ${str.label}`
      });
    });

    // Draw green Callout Card with proper line wrapping
    let itemY = strBoxY + 6;
    strengthLines.forEach(item => {
      const splitStr = doc.splitTextToSize(item.text, 150);
      
      // Draw bullet dot on first line of this item
      doc.setFillColor(colorLow[0], colorLow[1], colorLow[2]);
      doc.circle(26, itemY - 1, 1, 'F');
      
      splitStr.forEach((line, lineIdx) => {
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(9);
        
        if (lineIdx === 0 && item.category) {
          // Highlight category prefix in bold green
          const prefix = `[${item.category}]`;
          doc.setFont("Helvetica", "bold");
          doc.setTextColor(colorLow[0], colorLow[1], colorLow[2]);
          doc.text(prefix, 30, itemY);
          
          const prefixW = doc.getTextWidth(prefix);
          doc.setFont("Helvetica", "normal");
          doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
          doc.text(line.substring(prefix.length), 30 + prefixW + 1, itemY);
        } else {
          doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
          doc.text(line, 30, itemY);
        }
        itemY += 5.5;
      });
    });

    const strengthBoxHeight = itemY - strBoxY + 1.5;
    doc.setLineWidth(0.4);
    doc.setDrawColor(colorLow[0], colorLow[1], colorLow[2]); // Green border
    doc.setFillColor(bgLow[0], bgLow[1], bgLow[2]); // Light green fill
    doc.roundedRect(20, strBoxY, 170, strengthBoxHeight, 2, 2, 'FD');

    y += strengthBoxHeight + 10;
  }

  // 2. Vulnerability Gaps & Action Plans Section (Disadvantages grouped directly with Actions)
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text("Vulnerability Diagnostics & Action Plans", 20, y);
  y += 6;

  const gaps = [];
  activeQuestions.forEach((q, idx) => {
    const userChoice = userAnswers[idx];
    if (userChoice.riskPoints > 0) {
      gaps.push({
        category: q.category,
        questionText: q.text,
        chosenText: userChoice.text,
        points: userChoice.riskPoints,
        label: userChoice.riskLabel,
        recommendation: userChoice.recommendation
      });
    }
  });

  if (gaps.length === 0) {
    // Green perfect card
    doc.setLineWidth(0.4);
    doc.setDrawColor(colorLow[0], colorLow[1], colorLow[2]);
    doc.setFillColor(bgLow[0], bgLow[1], bgLow[2]);
    doc.roundedRect(20, y, 170, 20, 2, 2, 'FD');
    
    doc.setFont("Helvetica", "bold");
    doc.setTextColor(colorLow[0], colorLow[1], colorLow[2]);
    doc.text("PERFECT SECURITY SHIELD ACTIVE", 25, y + 8);
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text("Your digital behaviors align fully with recommended defense protocols. No active vulnerabilities identified.", 25, y + 14);
    y += 28;
  } else {
    gaps.forEach((gap, index) => {
      let borderC = colorMedium;
      let fillC = bgMedium;
      let labelPrefix = "[MODERATE RISK]";

      if (gap.points === 10) {
        borderC = colorCritical;
        fillC = bgCritical;
        labelPrefix = "[CRITICAL RISK]";
      } else if (gap.points >= 7) {
        borderC = colorHigh;
        fillC = bgHigh;
        labelPrefix = "[HIGH RISK]";
      }

      // Title & Text wrap sizing
      const titleStr = `${labelPrefix} ${gap.category} - ${gap.label}`;
      const gapText = `Identified Gap: User selected "${gap.chosenText}"`;
      const actionText = `Mitigation Action: ${gap.recommendation}`;

      const splitGapText = doc.splitTextToSize(gapText, 160);
      const splitActionText = doc.splitTextToSize(actionText, 160);

      // Card height calculation
      const gapHeight = splitGapText.length * 4.2;
      const actionHeight = splitActionText.length * 4.2;
      const cardH = 6 + 6 + gapHeight + 1.5 + actionHeight + 5;

      // Page boundary check
      if (y + cardH > 265) {
        doc.addPage();
        
        // Page Header Strip
        doc.setFillColor(navy[0], navy[1], navy[2]);
        doc.rect(0, 0, 210, 15, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(9);
        doc.text("HUMAN RISK AUDIT REPORT  |  SECURITY DIAGNOSTICS", 20, 9.5);
        
        y = 25;
      }

      // Draw the vulnerability card border and fill
      doc.setLineWidth(0.4);
      doc.setDrawColor(borderC[0], borderC[1], borderC[2]);
      doc.setFillColor(fillC[0], fillC[1], fillC[2]);
      doc.roundedRect(20, y, 170, cardH, 2, 2, 'FD');

      let currentY = y + 6;

      // Draw card title
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(borderC[0], borderC[1], borderC[2]);
      doc.text(titleStr, 25, currentY);
      currentY += 6;

      // Draw Identified Gap
      doc.setFont("Helvetica", "oblique");
      doc.setFontSize(9);
      doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
      doc.text(splitGapText, 25, currentY);
      currentY += (splitGapText.length * 4.2) + 1.5;

      // Draw Action Plan
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.text(splitActionText, 25, currentY);

      y += cardH + 7;
    });
  }

  // 3. Global Threat Intelligence Benchmarks (Statistical Data)
  const statsBoxH = 32;
  if (y + statsBoxH > 265) {
    doc.addPage();
    // Page Header Strip
    doc.setFillColor(navy[0], navy[1], navy[2]);
    doc.rect(0, 0, 210, 15, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(9);
    doc.text("HUMAN RISK AUDIT REPORT  |  SECURITY DIAGNOSTICS", 20, 9.5);
    
    y = 25;
  }

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.text("Global Threat Intelligence Benchmarks", 20, y);
  y += 5;

  doc.setLineWidth(0.4);
  doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
  doc.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
  doc.roundedRect(20, y, 170, 25, 2, 2, 'FD');

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);

  doc.setFont("Helvetica", "bold");
  doc.setTextColor(colorCritical[0], colorCritical[1], colorCritical[2]);
  doc.text("81%", 25, y + 7);
  doc.setFont("Helvetica", "normal");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("of corporate breaches involve compromised or weak credentials. (Verizon DBIR)", 34, y + 7);

  doc.setFont("Helvetica", "bold");
  doc.setTextColor(colorHigh[0], colorHigh[1], colorHigh[2]);
  doc.text("90%", 25, y + 13);
  doc.setFont("Helvetica", "normal");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("of targeted cyber attacks initiate via phishing/social engineering. (CISA)", 34, y + 13);

  doc.setFont("Helvetica", "bold");
  doc.setTextColor(colorMedium[0], colorMedium[1], colorMedium[2]);
  doc.text("60%", 25, y + 19);
  doc.setFont("Helvetica", "normal");
  doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
  doc.text("of system breaches target unpatched local hardware and device vulnerabilities.", 34, y + 19);


  // ==========================================
  // FOOTER AND PAGE NUMBER POST-PROCESSOR
  // ==========================================
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    
    // Bottom border line
    doc.setLineWidth(0.3);
    doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
    doc.line(20, 278, 190, 278);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
    doc.text(`CONFIDENTIAL - PASSWORD PROTECTED  |  PAGE ${i} OF ${totalPages}`, 20, 283);
    doc.text("BHC STUDIOZ SECURITY SERVICES", 140, 283);
  }

  // Save PDF using safe formatted file name
  const safeName = userName.replace(/\s+/g, '_');
  doc.save(`Security_Profile_${safeName}.pdf`);
}
