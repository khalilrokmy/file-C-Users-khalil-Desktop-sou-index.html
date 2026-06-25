/* ==========================================================================
   HUMAN AI RH - INTERACTIVE SCRIPT
   Author: Antigravity Code Assistant
   Description: Manages the simulated demo player, voice waves, and HR decision board
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. NAVIGATION & RESPONSIVE MENU
       ========================================================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('open');
            // Toggle menu display for simple mobile layout
            if (navMenu.classList.contains('active')) {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = 'rgba(8, 12, 20, 0.95)';
                navMenu.style.padding = '20px';
                navMenu.style.borderBottom = '1px solid var(--border-color)';
            } else {
                navMenu.style.display = '';
            }
        });
    }
    
    // Highlight Active Link on Scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 150; // offset for navbar
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       2. SIMULATED DEMO VIDEO PLAYER (NOVA ASSISTANT)
       ========================================================================== */
    const playBtn = document.getElementById('play-btn');
    const playIcon = document.getElementById('play-icon');
    const muteBtn = document.getElementById('mute-btn');
    const muteIcon = document.getElementById('mute-icon');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-container');
    const videoTime = document.getElementById('video-time');
    const avatarContainer = document.getElementById('avatar-container');
    const voiceWave = document.getElementById('voice-wave');
    const gestureEl = document.getElementById('avatar-gesture');
    const hudStatus = document.getElementById('hud-status');
    const hudIndicator = document.getElementById('hud-indicator');
    const stepCards = document.querySelectorAll('.step-card');
    
    let isPlaying = false;
    let isMuted = false;
    let currentTime = 0; // 0 to 50 seconds
    const totalTime = 50;
    let playInterval = null;
    let waveInterval = null;
    let lastSpokenText = "";

    // Subtitles content synced with timestamps
    const subtitles = [
        { start: 0, end: 10, text: "Étape 1 : Collecte des données. Nova agrège de manière sécurisée et éthique les indicateurs de performance, de charge de travail et de climat d'équipe." },
        { start: 10, end: 20, text: "Étape 2 : Analyse IA. L'algorithme croise les données pour déceler les signaux faibles, comme le risque de burn-out ou un manque prolongé d'évolution." },
        { start: 20, end: 30, text: "Étape 3 : Génération de recommandations. Nova formule un plan d'action personnalisé et motivé, par exemple une formation clé et du télétravail." },
        { start: 30, end: 40, text: "Étape 4 : Validation Humaine. Étape pivot : l'IA propose, mais l'humain dispose. Le manager RH arbitre la suggestion grâce à son intelligence sensible." },
        { start: 40, end: 50, text: "Étape 5 : Suivi continu. Une fois la décision validée par vos soins, la plateforme évalue en continu le gain en engagement et en bien-être." }
    ];

    // SVG icons helper
    const playSvg = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
    const pauseSvg = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
    const soundOnSvg = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>';
    const soundOffSvg = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>';

    // Load Speech Synthesis Voices
    let voices = [];
    function loadVoices() {
        voices = window.speechSynthesis.getVoices();
    }
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    function speakText(text) {
        window.speechSynthesis.cancel();
        
        if (isMuted || !text) {
            return;
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'fr-FR';
        
        const frenchVoice = voices.find(voice => voice.lang.toLowerCase().includes('fr'));
        if (frenchVoice) {
            utterance.voice = frenchVoice;
        }
        
        window.speechSynthesis.speak(utterance);
        lastSpokenText = text;
    }

    function animateGesturePulse() {
        if (!gestureEl) {
            return;
        }
        gestureEl.classList.add('anticipate');
        setTimeout(() => {
            gestureEl && gestureEl.classList.remove('anticipate');
        }, 950);
    }

    function togglePlay() {
        if (isPlaying) {
            pauseDemo();
        } else {
            playDemo();
        }
    }

    function playDemo() {
        isPlaying = true;
        playIcon.innerHTML = pauseSvg;
        avatarContainer.classList.add('active');
        if (gestureEl) {
            gestureEl.classList.add('active');
        }
        voiceWave.classList.add('active');
        hudStatus.innerText = "SPEAKING";
        hudStatus.style.color = "var(--color-ai)";
        hudIndicator.classList.add('live');
        
        // Start with a small hand gesture anticipation before Nova parle
        animateGesturePulse();
        updatePlayerUI();
        
        // Start Time interval
        playInterval = setInterval(() => {
            if (currentTime < totalTime) {
                currentTime += 0.5;
                updatePlayerUI();
            } else {
                // Loop back or stop
                currentTime = 0;
                pauseDemo();
                updatePlayerUI();
            }
        }, 500);

        // Start Waveform animations
        const waveBars = document.querySelectorAll('.wave-bar');
        waveInterval = setInterval(() => {
            waveBars.forEach(bar => {
                const randomHeight = Math.floor(Math.random() * 26) + 4; // 4px to 30px
                bar.style.height = `${randomHeight}px`;
            });
        }, 100);
    }

    function pauseDemo() {
        isPlaying = false;
        playIcon.innerHTML = playSvg;
        avatarContainer.classList.remove('active');
        if (gestureEl) {
            gestureEl.classList.remove('active');
        }
        voiceWave.classList.remove('active');
        hudStatus.innerText = "STANDBY";
        hudStatus.style.color = "";
        hudIndicator.classList.remove('live');
        
        clearInterval(playInterval);
        clearInterval(waveInterval);
        
        // Cancel SpeechSynthesis and clear lastSpokenText
        window.speechSynthesis.cancel();
        lastSpokenText = "";
        
        // Reset wave heights
        const waveBars = document.querySelectorAll('.wave-bar');
        waveBars.forEach((bar, index) => {
            const staticHeights = [10, 15, 24, 8, 18, 12, 20, 10];
            bar.style.height = `${staticHeights[index % staticHeights.length]}px`;
        });
    }

    function updatePlayerUI() {
        // Update progress bar
        const percentage = (currentTime / totalTime) * 100;
        progressBar.style.width = `${percentage}%`;
        
        // Update Time text
        const currentMin = Math.floor(currentTime / 60);
        const currentSec = Math.floor(currentTime % 60);
        const totalMin = Math.floor(totalTime / 60);
        const totalSec = Math.floor(totalTime % 60);
        videoTime.innerText = `${currentMin}:${currentSec < 10 ? '0' : ''}${currentSec} / ${totalMin}:${totalSec < 10 ? '0' : ''}${totalSec}`;
        
        // Talk and gesture with the avatar while the demo plays
        const currentSpeech = subtitles.find(sub => currentTime >= sub.start && currentTime < sub.end);
        if (currentSpeech) {
            if (isPlaying && lastSpokenText !== currentSpeech.text) {
                animateGesturePulse();
                speakText(currentSpeech.text);
            }
        }

        // Update Active Step side-card
        const currentStepIndex = Math.floor(currentTime / 10);
        stepCards.forEach((card, index) => {
            if (index === currentStepIndex) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
    }

    // Step cards click navigation
    stepCards.forEach(card => {
        card.addEventListener('click', () => {
            const time = parseInt(card.getAttribute('data-time'), 10);
            currentTime = time;
            lastSpokenText = ""; // Reset to force speak
            if (!isPlaying) {
                playDemo();
            } else {
                updatePlayerUI();
            }
        });
    });

    // Progress bar seeking
    if (progressContainer) {
        progressContainer.addEventListener('click', (e) => {
            const containerWidth = progressContainer.clientWidth;
            const clickX = e.offsetX;
            const clickPercentage = clickX / containerWidth;
            currentTime = Math.round(clickPercentage * totalTime);
            lastSpokenText = ""; // Reset to force speak
            updatePlayerUI();
        });
    }

    if (playBtn) {
        playBtn.addEventListener('click', togglePlay);
    }

    if (muteBtn && muteIcon) {
        muteBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            if (isMuted) {
                muteIcon.innerHTML = soundOffSvg;
                window.speechSynthesis.cancel();
            } else {
                muteIcon.innerHTML = soundOnSvg;
                // Speak if demo is currently playing
                if (isPlaying) {
                    const currentSub = subtitles.find(sub => currentTime >= sub.start && currentTime < sub.end);
                    if (currentSub) {
                        speakText(currentSub.text);
                    }
                }
            }
        });
    }


    /* ==========================================================================
       3. INTERACTIVE COCKPIT / DECISION DASHBOARD
       ========================================================================== */
    const sliderConf = document.getElementById('slider-conf');
    const valConf = document.getElementById('val-conf');
    const sliderEmp = document.getElementById('slider-emp');
    const valEmp = document.getElementById('val-emp');
    const sliderBudget = document.getElementById('slider-budget');
    const valBudget = document.getElementById('val-budget');
    const empathyFeedback = document.getElementById('empathy-feedback');
    const btnValidate = document.getElementById('btn-validate-decision');
    const successAlert = document.getElementById('success-alert');
    const successAlertText = document.getElementById('success-alert-text');

    // Sync Slider Inputs
    if (sliderConf && valConf) {
        sliderConf.addEventListener('input', () => {
            valConf.innerText = `${sliderConf.value}%`;
        });
    }

    if (sliderBudget && valBudget) {
        sliderBudget.addEventListener('input', () => {
            const formattedBudget = parseInt(sliderBudget.value, 10).toLocaleString('fr-FR');
            valBudget.innerText = `${formattedBudget} €`;
        });
    }

    if (sliderEmp && valEmp && empathyFeedback) {
        sliderEmp.addEventListener('input', () => {
            const val = parseInt(sliderEmp.value, 10);
            valEmp.innerText = `${val}%`;
            
            // Dynamic text updates reflecting the Chevalier & Dejoux alignment
            if (val < 30) {
                empathyFeedback.innerText = "Alerte : Une décision purement algorithmique sans dialogue direct risque de frustrer Thomas et d'accélérer son départ.";
                empathyFeedback.style.color = "#ef4444"; // Red alarm
            } else if (val >= 30 && val <= 75) {
                empathyFeedback.innerText = "Dialogue engagé : Vous avez pris en compte son entretien café. Thomas apprécie d'être consulté.";
                empathyFeedback.style.color = "var(--text-secondary)";
            } else {
                empathyFeedback.innerText = "Empathie humaine élevée : Grâce à votre écoute active, Thomas s'est confié. Il souhaite à terme encadrer des développeurs juniors.";
                empathyFeedback.style.color = "#34d399"; // Green success tint
            }
        });
    }

    // Validate Action Simulation
    if (btnValidate) {
        btnValidate.addEventListener('click', () => {
            const empVal = parseInt(sliderEmp.value, 10);
            const budgetVal = parseInt(sliderBudget.value, 10);
            
            btnValidate.innerText = "Décision Appliquée !";
            btnValidate.style.background = "#10b981";
            btnValidate.style.boxShadow = "0 0 15px rgba(16, 185, 129, 0.4)";
            
            let message = "";
            
            if (empVal >= 75 && budgetVal >= 4000) {
                message = `Plan validé avec ${budgetVal.toLocaleString('fr-FR')} € alloués. Votre empathie élevée a permis d'ajouter un rôle de tuteur pour Thomas. Le risque de départ s'effondre à 5% !`;
            } else if (empVal < 30) {
                message = `Plan enregistré avec ${budgetVal.toLocaleString('fr-FR')} € alloués. Cependant, le manque d'écoute (empathie faible) crée un climat de méfiance. Risque de départ toujours à 48%.`;
            } else if (budgetVal < 3000) {
                message = `Plan validé à budget réduit (${budgetVal.toLocaleString('fr-FR')} €). Thomas est déçu par l'investissement de formation insuffisant. Risque de départ réduit modérément à 55%.`;
            } else {
                message = `Décision appliquée ! Budget de ${budgetVal.toLocaleString('fr-FR')} € alloué. Collaboration IA-Humain optimale. Le risque de départ est abaissé à 18%.`;
            }
            
            if (successAlertText && successAlert) {
                successAlertText.innerText = message;
                successAlert.classList.add('visible');
            }
            
            // Revert button status after 4 seconds
            setTimeout(() => {
                btnValidate.innerText = "Valider et Appliquer la Décision";
                btnValidate.style.background = "";
                btnValidate.style.boxShadow = "";
            }, 4000);
        });
    }
});
