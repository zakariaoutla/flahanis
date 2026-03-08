document.addEventListener('DOMContentLoaded', () => {

    // --- TRANSLATIONS ---
    const translations = {
        en: {
            nav_home: "Home", nav_scan: "Scan", nav_chat: "Chat", nav_info: "Info",
            hero_pill: "AI-Powered", hero_title_1: "Detect Plant", hero_title_2: "Diseases",
            hero_desc: "Upload a leaf photo for instant AI diagnosis with a precise treatment plan.",
            scan_cta: "Scan a Plant", how_it_works: "How it works",
            step_1_num: "01", step_1_title: "Upload", step_1_desc: "Take a clear photo of the leaf",
            step_2_num: "02", step_2_title: "Analyze", step_2_desc: "AI scans for disease patterns",
            step_3_num: "03", step_3_title: "Treat", step_3_desc: "Get a precise treatment plan",
            features: "Features",
            feat_1_title: "Disease Detection", feat_1_desc: "5+ plant diseases, 90%+ accuracy",
            feat_2_title: "Treatment Guide", feat_2_desc: "Tailored plans by severity level",
            feat_3_title: "AI Assistant", feat_3_desc: "Gemini-powered expert advice",
            feat_4_title: "Confidence Scoring", feat_4_desc: "Know how certain the AI result is",
            upload_title: "Upload Leaf Photo", upload_desc: "Tap to choose a photo, or drag & drop",
            upload_hint: "PNG · JPG · JPEG", scanning: "Scanning leaf...", change_photo: "Change",
            analyze_btn: "Analyze Plant", result_empty: "Scan a leaf to see analysis results",
            chat_greeting: "Hello! I'm your Agri-AI assistant. How can I help you with your plants today?",
            chat_btn_darija: "🗣️ Tkelm m3aya b Darija (Speak Darija)", chat_placeholder: "Ask about your plant...",
            info_desc: "AI-powered plant disease detection for farmers and crop managers worldwide.",
            info_step_1_title: "Upload a leaf photo", info_step_1_desc: "Take a clear photo of the affected leaf and upload it to the scanner.",
            info_step_2_title: "AI Analysis", info_step_2_desc: "MobileNetV2 model identifies disease patterns in under 2 seconds.",
            info_step_3_title: "Get Treatment", info_step_3_desc: "Receive a precise treatment plan and prevention tips for your crop.",
            technology: "Technology", acc_chip: "90%+ Accuracy", dis_chip: "5+ Diseases",
            view_api: "View API Documentation", mini_healthy: "Healthy · 94%"
        },
        fr: {
            nav_home: "Accueil", nav_scan: "Scanner", nav_chat: "Chat", nav_info: "Info",
            hero_pill: "Propulsé par l'IA", hero_title_1: "Détecter les", hero_title_2: "Maladies",
            hero_desc: "Téléchargez une photo pour un diagnostic instantané et un plan de traitement précis.",
            scan_cta: "Scanner une plante", how_it_works: "Comment ça marche",
            step_1_num: "01", step_1_title: "Télécharger", step_1_desc: "Prenez une photo claire",
            step_2_num: "02", step_2_title: "Analyser", step_2_desc: "L'IA scanne les modèles",
            step_3_num: "03", step_3_title: "Traiter", step_3_desc: "Obtenez un plan précis",
            features: "Fonctionnalités",
            feat_1_title: "Détection de maladies", feat_1_desc: "Précision de 90%+",
            feat_2_title: "Guide de traitement", feat_2_desc: "Plans personnalisés",
            feat_3_title: "Assistant IA", feat_3_desc: "Conseils d'expert Gemini",
            feat_4_title: "Score de confiance", feat_4_desc: "Niveaux de certitude",
            upload_title: "Télécharger la photo", upload_desc: "Appuyez pour choisir ou glisser-déposer",
            upload_hint: "PNG · JPG · JPEG", scanning: "Analyse en cours...", change_photo: "Modifier",
            analyze_btn: "Analyser la plante", result_empty: "Scannez une feuille pour voir les résultats",
            chat_greeting: "Bonjour! Je suis votre assistant Agri-IA. Comment puis-je vous aider?",
            chat_btn_darija: "🗣️ Parler en Darija", chat_placeholder: "Posez votre question...",
            info_desc: "Détection de maladies des plantes basée sur l'IA pour les agriculteurs mondiaux.",
            info_step_1_title: "Photo de feuille", info_step_1_desc: "Prenez une photo claire.",
            info_step_2_title: "Analyse IA", info_step_2_desc: "Modèle MobileNetV2 rapide.",
            info_step_3_title: "Traitement", info_step_3_desc: "Recevez un plan précis.",
            technology: "Technologie", acc_chip: "90%+ Précision", dis_chip: "5+ Maladies",
            view_api: "Voir la documentation API", mini_healthy: "Sain · 94%"
        },
        ar: {
            nav_home: "الرئيسية", nav_scan: "فحص", nav_chat: "محادثة", nav_info: "معلومات",
            hero_pill: "بتقنية الذكاء الاصطناعي", hero_title_1: "اكتشاف", hero_title_2: "أمراض النباتات",
            hero_desc: "قم بتحميل صورة ورقة لتشخيص فوري بالذكاء الاصطناعي وخطة علاج دقيقة.",
            scan_cta: "افحص نبتة", how_it_works: "كيف يعمل",
            step_1_num: "٠١", step_1_title: "تحميل", step_1_desc: "التقط صورة واضحة",
            step_2_num: "٠٢", step_2_title: "تحليل", step_2_desc: "الذكاء الاصطناعي يحلل",
            step_3_num: "٠٣", step_3_title: "علاج", step_3_desc: "احصل على خطة دقيقة",
            features: "المميزات",
            feat_1_title: "اكتشاف الأمراض", feat_1_desc: "دقة 90٪+",
            feat_2_title: "دليل العلاج", feat_2_desc: "خطط مخصصة",
            feat_3_title: "مساعد الذكاء الاصطناعي", feat_3_desc: "نصائح خبير من Gemini",
            feat_4_title: "مستوى الثقة", feat_4_desc: "معرفة مدى يقين الذكاء الاصطناعي",
            upload_title: "تحميل صورة الورقة", upload_desc: "اضغط لاختيار صورة أو اسحبها هنا",
            upload_hint: "PNG · JPG · JPEG", scanning: "جاري فحص الورقة...", change_photo: "تغيير",
            analyze_btn: "تحليل النبتة", result_empty: "قم بفحص ورقة لرؤية نتائج التحليل",
            chat_greeting: "مرحباً! أنا مساعدك الزراعي. كيف يمكنني مساعدتك في نباتاتك اليوم؟",
            chat_btn_darija: "🗣️ تكلم بالدارجة", chat_placeholder: "اسأل عن نبتتك...",
            info_desc: "اكتشاف أمراض النباتات بالذكاء الاصطناعي للمزارعين حول العالم.",
            info_step_1_title: "صورة الورقة", info_step_1_desc: "صور الورقة بوضوح.",
            info_step_2_title: "تحليل ذكي", info_step_2_desc: "نموذج سريع ودقيق.",
            info_step_3_title: "العلاج", info_step_3_desc: "احصل على نصائح دقيقة.",
            technology: "التقنيات", acc_chip: "90٪+ دقة", dis_chip: "أكثر من 5 أمراض",
            view_api: "عرض توثيق واجهة برمجة التطبيقات", mini_healthy: "سليم · 94%"
        },
        darija: {
            nav_home: "رئيسية", nav_scan: "سكان", nav_chat: "شات", nav_info: "معلومات",
            hero_pill: "بالذكاء الاصطناعي", hero_title_1: "اكتشف", hero_title_2: "المرض دالنبات",
            hero_desc: "أبلودي تصويرة دالورقة باش يعطيك الذكاء الاصطناعي التشخيص والدوا.",
            scan_cta: "سكاني نبتة", how_it_works: "كيفاش خدام",
            step_1_num: "01", step_1_title: "صور", step_1_desc: "صور ورقة واضحة",
            step_2_num: "02", step_2_title: "حلل", step_2_desc: "لـ IA كايقلب المرض",
            step_3_num: "03", step_3_title: "داوي", step_3_desc: "خود خطة دالعلاج",
            features: "المميزات",
            feat_1_title: "اكتشاف الأمراض", feat_1_desc: "أكثر من 90٪ دقة",
            feat_2_title: "طريقة العلاج", feat_2_desc: "خطط على حساب المرض",
            feat_3_title: "مساعد IA", feat_3_desc: "نصائح خبير من Gemini",
            feat_4_title: "درجة التأكد", feat_4_desc: "شحال الذكاء الاصطناعي متأكد",
            upload_title: "حط تصويرة دالورقة", upload_desc: "كليكي باش تختار تصويرة",
            upload_hint: "PNG · JPG · JPEG", scanning: "كايسكاني...", change_photo: "بدل التصويرة",
            analyze_btn: "حلل النبتة", result_empty: "سكاني ورقة باش تشوف النتيجة",
            chat_greeting: "السلام عليكم! أنا المساعد الزراعي ديالك. كيفاش نقدر نعاونك اليوم؟",
            chat_btn_darija: "🗣️ بغيت نهضر بالدارجة", chat_placeholder: "سول على نبتتك...",
            info_desc: "اكتشاف أمراض النباتات بالذكاء الاصطناعي للمزارعين.",
            info_step_1_title: "تصويرة الورقة", info_step_1_desc: "صور الورقة بوضوح.",
            info_step_2_title: "تحليل ذكي", info_step_2_desc: "نتيجة دغيا.",
            info_step_3_title: "العلاج", info_step_3_desc: "خود نصائح دقيقة.",
            technology: "التقنيات", acc_chip: "90٪ دقة", dis_chip: "5 أمراض",
            view_api: "شوف API Doc", mini_healthy: "سليم · 94%"
        }
    };

    let currentLanguage = 'en';

    function setLanguage(langCode) {
        currentLanguage = langCode;
        const root = document.documentElement;

        // Define direction
        if (langCode === 'ar' || langCode === 'darija') {
            root.setAttribute('dir', 'rtl');
            root.setAttribute('lang', 'ar');
        } else {
            root.setAttribute('dir', 'ltr');
            root.setAttribute('lang', langCode);
        }

        // Apply translations
        const dict = translations[langCode] || translations['en'];

        // Update all text nodes with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.innerText = dict[key];
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            if (dict[key]) {
                el.placeholder = dict[key];
            }
        });

        // If 'darija' was selected, hide the specific Darija chat pill since we are now in Darija
        const chatChips = document.getElementById('chat-chips');
        if (chatChips) {
            if (langCode === 'darija') {
                chatChips.style.display = 'none';
            } else {
                chatChips.style.display = 'flex';
            }
        }
    }

    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            setLanguage(e.target.value);
        });
    }

    // ─── SCREEN TITLES ───────────────────────────────────────────────────────
    const SCREEN_TITLES = {
        home: 'nav_home',
        scan: 'nav_scan',
        chat: 'nav_chat',
        info: 'nav_info'
    };

    // ─── DOM REFS ────────────────────────────────────────────────────────────
    const screenTitle = document.getElementById('screen-title');
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const scanPH = document.getElementById('scan-placeholder');
    const previewWrapper = document.getElementById('preview-wrapper');
    const previewImg = document.getElementById('preview-img');
    const predictBtn = document.getElementById('predict-btn');
    const resultContainer = document.getElementById('result-container');
    const resultEmpty = document.getElementById('result-empty');
    const fileNameEl = document.getElementById('file-name');
    const scanOverlay = document.getElementById('scan-overlay');
    const scanLabel = document.getElementById('scan-label');
    const changeBtn = document.getElementById('change-btn');

    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatHistory = document.getElementById('chat-history');
    const btnDarija = document.getElementById('btn-darija');

    let selectedFile = null;

    // ─── TAB NAVIGATION ──────────────────────────────────────────────────────
    function switchScreen(id) {
        // Update screens
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById('screen-' + id);
        if (target) target.classList.add('active');

        // Update nav tabs
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        const tab = document.querySelector(`.nav-tab[data-screen="${id}"]`);
        if (tab) tab.classList.add('active');

        // Update header title based on current language
        if (screenTitle) {
            const key = SCREEN_TITLES[id];
            const dict = translations[currentLanguage] || translations['en'];
            screenTitle.textContent = dict[key] || '';
        }
    }

    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => switchScreen(tab.dataset.screen));
    });

    // Home CTA → go to scan
    const goScanBtn = document.getElementById('go-scan-btn');
    if (goScanBtn) goScanBtn.addEventListener('click', () => switchScreen('scan'));

    // Feature list items with data-nav attribute
    document.querySelectorAll('[data-nav]').forEach(el => {
        el.addEventListener('click', () => switchScreen(el.dataset.nav));
    });

    // ─── UPLOAD LOGIC ────────────────────────────────────────────────────────
    uploadArea.addEventListener('click', (e) => {
        if (e.target === changeBtn || changeBtn.contains(e.target)) return;
        fileInput.click();
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('active');
    });

    uploadArea.addEventListener('dragleave', (e) => {
        if (!uploadArea.contains(e.relatedTarget)) {
            uploadArea.classList.remove('active');
        }
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('active');
        if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleFile(e.target.files[0]);
    });

    changeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetScan();
        fileInput.click();
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file (PNG, JPG, or JPEG).');
            return;
        }

        selectedFile = file;
        fileNameEl.textContent = file.name;

        const reader = new FileReader();
        reader.onload = (ev) => {
            previewImg.src = ev.target.result;
            scanPH.style.display = 'none';
            previewWrapper.style.display = 'block';
            scanOverlay.classList.add('hidden');
            scanLabel.classList.add('hidden');
            predictBtn.disabled = false;
        };
        reader.readAsDataURL(file);

        clearResults();
    }

    function resetScan() {
        selectedFile = null;
        fileNameEl.textContent = '';
        fileInput.value = '';
        previewWrapper.style.display = 'none';
        scanPH.style.display = '';
        predictBtn.disabled = true;
        scanOverlay.classList.add('hidden');
        scanLabel.classList.add('hidden');
        clearResults();
    }

    function clearResults() {
        const existing = resultContainer.querySelector('.result-content');
        if (existing) existing.remove();
        if (resultEmpty) resultEmpty.style.display = '';
    }

    // ─── PREDICTION ──────────────────────────────────────────────────────────
    predictBtn.addEventListener('click', async () => {
        if (!selectedFile) return;

        predictBtn.disabled = true;
        predictBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                 stroke-linecap="round" stroke-linejoin="round"
                 style="animation:spin 0.9s linear infinite; flex-shrink:0">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Analyzing...
        `;

        scanOverlay.classList.remove('hidden');
        scanLabel.classList.remove('hidden');
        clearResults();

        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            const response = await fetch('/api/predict', { method: 'POST', body: formData });
            if (!response.ok) throw new Error('Prediction failed');

            const data = await response.json();
            await new Promise(r => setTimeout(r, 480)); // let scan animation breathe
            displayResult(data);
        } catch (err) {
            console.error(err);
            alert('Error analyzing image. Please try again.');
        } finally {
            predictBtn.disabled = false;
            predictBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                     stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                Analyze Plant
            `;
            scanOverlay.classList.add('hidden');
            scanLabel.classList.add('hidden');
        }
    });

    function displayResult(data) {
        if (resultEmpty) resultEmpty.style.display = 'none';
        const prev = resultContainer.querySelector('.result-content');
        if (prev) prev.remove();

        const severity = (data.severity || 'none').toLowerCase();
        const confidence = (data.confidence * 100).toFixed(1);
        const diseaseName = (data.class_name || '')
            .replace(/__/g, ' › ')
            .replace(/_/g, ' ');

        let statusLabel, statusClass;
        if (severity === 'high') {
            statusLabel = 'Critical'; statusClass = 'critical';
        } else if (severity === 'medium') {
            statusLabel = 'Advisory'; statusClass = 'advisory';
        } else {
            statusLabel = 'Healthy'; statusClass = 'healthy';
        }

        resultContainer.insertAdjacentHTML('beforeend', `
            <div class="result-content">
                <span class="result-status-badge ${statusClass}">● ${statusLabel}</span>
                <div class="result-disease-name">${escapeHtml(diseaseName)}</div>
                <div>
                    <div class="result-conf-row">
                        <span class="result-conf-label">Confidence</span>
                        <span class="result-conf-value">${confidence}%</span>
                    </div>
                    <div class="conf-bar-track">
                        <div class="conf-bar-fill" style="width:0%" data-target="${confidence}%"></div>
                    </div>
                </div>
                <div class="result-section">
                    <div class="result-section-label">Severity</div>
                    <span class="severity-pill severity-${severity}">${escapeHtml(data.severity || 'None')}</span>
                </div>
                <div class="result-section">
                    <div class="result-section-label">Recommended Treatment</div>
                    <p class="result-section-text">${escapeHtml(data.solution || 'No treatment required.')}</p>
                </div>
            </div>
        `);

        // Animate confidence bar
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const bar = resultContainer.querySelector('.conf-bar-fill');
                if (bar) bar.style.width = bar.dataset.target;
            });
        });

        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // ─── CHAT ────────────────────────────────────────────────────────────────
    // Conversation history — sent to backend so Gemini retains context
    let conversationHistory = [];

    if (btnDarija) {
        btnDarija.addEventListener('click', () => {
            chatInput.value = "Salam, bghaytk tjawebni b darija lmaghribiya men daba lfoq. (Hello, please answer me in Moroccan Darija from now on.)";
            handleChat();
            btnDarija.parentElement.style.display = 'none'; // hide chips after selection
        });
    }

    async function handleChat() {
        const message = chatInput.value.trim();
        if (!message) return;

        addChatBubble(message, 'user');
        chatInput.value = '';
        chatSendBtn.disabled = true;

        const typingId = addTypingIndicator();

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message,
                    history: conversationHistory   // send full history for context
                })
            });
            if (!response.ok) throw new Error('Chat failed');
            const data = await response.json();
            removeTypingIndicator(typingId);
            addChatBubble(data.response, 'ai');

            // Persist this turn for subsequent messages
            conversationHistory.push({ role: 'user', content: message });
            conversationHistory.push({ role: 'model', content: data.response });

            // Cap history at 20 turns (~10 exchanges) to avoid token overflow
            if (conversationHistory.length > 20) {
                conversationHistory = conversationHistory.slice(-20);
            }
        } catch (err) {
            console.error(err);
            removeTypingIndicator(typingId);
            addChatBubble('Sorry, I encountered an error. Please check your Gemini API key.', 'ai');
        } finally {
            chatSendBtn.disabled = false;
        }
    }

    function addChatBubble(text, sender) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;

        if (sender === 'ai') {
            bubble.innerHTML = `
                <div class="chat-avatar">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
                    </svg>
                </div>
                <div class="chat-text">${escapeHtml(text)}</div>
            `;
        } else {
            bubble.innerHTML = `<div class="chat-text">${escapeHtml(text)}</div>`;
        }

        chatHistory.appendChild(bubble);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function addTypingIndicator() {
        const id = 'typing-' + Date.now();
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble ai typing-indicator';
        bubble.id = id;
        bubble.innerHTML = `
            <div class="chat-avatar">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
                </svg>
            </div>
            <div class="chat-text">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatHistory.appendChild(bubble);
        chatHistory.scrollTop = chatHistory.scrollHeight;
        return id;
    }

    function removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(text));
        return div.innerHTML;
    }

    chatSendBtn.addEventListener('click', handleChat);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) handleChat();
    });

    // ─── INJECT SPIN KEYFRAME ─────────────────────────────────────────────────
    const s = document.createElement('style');
    s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(s);

});
