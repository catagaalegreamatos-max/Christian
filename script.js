document.addEventListener("DOMContentLoaded", () => {

  // 🎵 LOUD & RELIABLE CLICK SOUND EFFECT
  const clickSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-interface-click-1112.mp3");
  clickSound.volume = 0.9; // Very loud
  clickSound.preload = "auto"; // Load sound automatically

  function playClickSound() {
    clickSound.currentTime = 0; // Play instantly even if clicked fast
    clickSound.play().catch(err => {
      console.log("Note: Click a button first to enable audio");
    });
  }

  // Play sound ONLY when clicking buttons, options, links
  document.addEventListener("click", (e) => {
    const validTargets = e.target.matches(
      "button, label, a, input[type='radio'], .btn-primary, .btn-primary-lg, .btn-secondary"
    );
    if (validTargets) playClickSound();
  });


  // ❤️ FLOATING HEARTS BACKGROUND
  function createFloatingHearts() {
    const heartBg = document.createElement('div');
    heartBg.className = 'heart-bg';
    document.body.appendChild(heartBg);

    const totalHearts = 15;
    for (let i = 0; i < totalHearts; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = '❤️';
      heartBg.appendChild(heart);

      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${12 + Math.random() * 8}px`;
      heart.style.animationDuration = `${10 + Math.random() * 20}s`;
      heart.style.animationDelay = `${Math.random() * 15}s`;
    }
  }
  createFloatingHearts();


  // ❤️ HEART POP-UP ON CLICK
  document.addEventListener("click", (e) => {
    const heart = document.createElement("span");
    heart.classList.add("click-ripple");
    heart.textContent = "❤️";
    heart.style.left = e.pageX - 12 + "px";
    heart.style.top = e.pageY - 12 + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 800);
  });


  // ==========================================
  // WEBSITE MAIN FUNCTIONALITY
  // ==========================================
  const startBtn = document.getElementById("start-btn");
  const heroSection = document.getElementById("home");
  const assessmentSection = document.getElementById("assessment-section");
  const resultsSection = document.getElementById("results-section");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitBtn = document.getElementById("submit-btn");
  const restartBtn = document.getElementById("restart-btn");
  const progressBar = document.getElementById("progress-bar");
  const stepCounter = document.getElementById("step-counter");
  const steps = document.querySelectorAll(".question-step");

  let currentStep = 1;
  const totalSteps = 20;

  startBtn.addEventListener("click", () => {
    heroSection.classList.add("hidden");
    assessmentSection.classList.remove("hidden");
    updateFormUI();
  });

  nextBtn.addEventListener("click", () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps) {
        currentStep++;
        updateFormUI();
      }
    } else {
      alert("Please select an answer before continuing.");
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      updateFormUI();
    }
  });

  function validateCurrentStep() {
    const q = document.querySelector(`.question-step[data-step="${currentStep}"]`);
    return q.querySelector('input[type="radio"]:checked') !== null;
  }

  function updateFormUI() {
    steps.forEach(s => s.classList.toggle("hidden", parseInt(s.dataset.step) !== currentStep));
    progressBar.style.width = `${(currentStep/totalSteps)*100}%`;
    stepCounter.textContent = `Question ${currentStep} of ${totalSteps}`;
    prevBtn.disabled = currentStep === 1;
    nextBtn.classList.toggle("hidden", currentStep === totalSteps);
    submitBtn.classList.toggle("hidden", currentStep !== totalSteps);
  }

  const form = document.getElementById("assessment-form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validateCurrentStep()) return alert("Please answer the last question.");
    
    const formData = new FormData(form);
    let totalScore = 0;
    for (let v of formData.values()) totalScore += parseInt(v) || 0;

    generateAIInsights(totalScore);
    assessmentSection.classList.add("hidden");
    resultsSection.classList.remove("hidden");
  });

  function generateAIInsights(score) {
    const riskBadge = document.getElementById("risk-badge");
    const statusText = document.getElementById("status-text");
    const recList = document.getElementById("ai-recommendations-list");
    const expertTipsBox = document.querySelector(".expert-tips-box");
    const expertTipsList = document.querySelector(".expert-tips-list");
    const emergency = document.querySelector(".emergency-contacts");
    recList.innerHTML = "";

    let recs = [];
    let expertTipsHTML = "";

    if (score <= 20) {
      riskBadge.textContent = "Low Stress / Healthy State";
      riskBadge.className = "risk-badge risk-low";
      statusText.textContent = "Your emotional well-being looks good! Keep up your healthy habits.";
      recs = [
        "Maintain consistent sleep and daily routines.",
        "Make time for hobbies and people who make you happy.",
        "Practice short breathing exercises daily to stay calm."
      ];
      expertTipsHTML = `
        <li><strong>Keep your routine steady:</strong> Regular sleep and meals keep your mood stable <em>(WHO Guidelines)</em>.</li>
        <li><strong>Stay connected:</strong> Spend time with people who support and understand you <em>(Philippine Psychiatric Association)</em>.</li>
        <li><strong>Move your body:</strong> Light exercise releases natural mood boosters <em>(Makati Medical Center)</em>.</li>
        <li><strong>Practice gratitude:</strong> Note 1 good thing each day to stay positive <em>Dr. Reyes, R1MC</em>.</li>
      `;
      expertTipsBox.classList.remove("hidden");
      emergency.classList.add("hidden");
    } 
    else if (score <= 40) {
      riskBadge.textContent = "Moderate Stress";
      riskBadge.className = "risk-badge risk-med";
      statusText.textContent = "You are carrying some pressure — small changes will help a lot.";
      recs = [
        "Break large tasks into smaller, manageable steps.",
        "Set reasonable limits on social media use.",
        "Share your feelings with someone you trust."
      ];
      expertTipsHTML = `
        <li><strong>4-7-8 Breathing:</strong> Inhale 4s → Hold 7s → Exhale 8s to lower stress fast <em>(Dr. Bautista, ManilaMed)</em>.</li>
        <li><strong>Write it down:</strong> List worries to separate what you can control vs what you can't <em>(CBT Principles)</em>.</li>
        <li><strong>Take breaks:</strong> Rest every 30 minutes when studying <em>(UP Psychology Department)</em>.</li>
        <li><strong>Limit news/social media:</strong> Too much information increases anxiety <em>Mental Health Philippines</em>.</li>
      `;
      expertTipsBox.classList.remove("hidden");
      emergency.classList.add("hidden");
    } 
    else {
      riskBadge.textContent = "High Emotional Stress";
      riskBadge.className = "risk-badge risk-high";
      statusText.textContent = "Your stress levels are elevated — please reach out for support right away.";
      recs = [
        "You do not have to handle this alone — help is available.",
        "Reach out to your guidance counselor or trusted adult today.",
        "Use the numbers below for immediate, confidential help."
      ];
      expertTipsBox.classList.add("hidden");
      emergency.classList.remove("hidden");
    }

    recs.forEach(r => { const li=document.createElement("li"); li.textContent=r; recList.appendChild(li); });
    if(expertTipsHTML) expertTipsList.innerHTML = expertTipsHTML;
    saveAndDisplayHistory(score);
  }

  const STORAGE_KEY = "mentalWellnessAssessmentHistory";
  function loadHistory() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; } }
  function saveHistory(h) { localStorage.setItem(STORAGE_KEY, JSON.stringify(h)); }

  function saveAndDisplayHistory(score) {
    const label = score<=20?"Low Stress":score<=40?"Moderate Stress":"High Stress";
    const now = new Date();
    const entry = {
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),
      score, label
    };
    const history = loadHistory();
    history.push(entry);
    saveHistory(history);

    const historyBox = document.getElementById("assessment-history-box");
    const historyList = document.getElementById("history-list");
    const historySummary = document.getElementById("history-summary");
    if (history.length>0) {
      historyBox.classList.remove("hidden");
      historySummary.textContent = `Latest: ${label} (${score}/60)`;
      historyList.innerHTML = history.slice(-3).map(e => `<li>${e.date} ${e.time} — ${e.label} (${e.score})</li>`).join("");
    }
  }

  document.getElementById("home-link").addEventListener("click", e => {
    e.preventDefault();
    form.reset(); currentStep=1;
    assessmentSection.classList.add("hidden"); resultsSection.classList.add("hidden");
    heroSection.classList.remove("hidden"); updateFormUI();
  });

  document.getElementById("contrast-toggle").addEventListener("click", () => document.body.classList.toggle("high-contrast"));
  restartBtn.addEventListener("click", () => {
    form.reset(); currentStep=1;
    resultsSection.classList.add("hidden"); heroSection.classList.remove("hidden"); updateFormUI();
  });
});
