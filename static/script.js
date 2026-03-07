document.addEventListener('DOMContentLoaded', () => {

    // ─── SCREEN TITLES ───────────────────────────────────────────────────────
    const SCREEN_TITLES = {
        home: 'Home',
        scan: 'Plant Scanner',
        chat: 'AI Assistant',
        info: 'About'
    };

    // ─── DOM REFS ────────────────────────────────────────────────────────────
    const screenTitle   = document.getElementById('screen-title');
    const uploadArea    = document.getElementById('upload-area');
    const fileInput     = document.getElementById('file-input');
    const scanPH        = document.getElementById('scan-placeholder');
    const previewWrapper = document.getElementById('preview-wrapper');
    const previewImg    = document.getElementById('preview-img');
    const predictBtn    = document.getElementById('predict-btn');
    const resultContainer = document.getElementById('result-container');
    const resultEmpty   = document.getElementById('result-empty');
    const fileNameEl    = document.getElementById('file-name');
    const scanOverlay   = document.getElementById('scan-overlay');
    const scanLabel     = document.getElementById('scan-label');
    const changeBtn     = document.getElementById('change-btn');

    const chatInput     = document.getElementById('chat-input');
    const chatSendBtn   = document.getElementById('chat-send-btn');
    const chatHistory   = document.getElementById('chat-history');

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

        // Update header title
        if (screenTitle) screenTitle.textContent = SCREEN_TITLES[id] || '';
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

        const severity    = (data.severity || 'none').toLowerCase();
        const confidence  = (data.confidence * 100).toFixed(1);
        const diseaseName = (data.class_name || '')
            .replace(/__/g, ' › ')
            .replace(/_/g, ' ');

        let statusLabel, statusClass;
        if (severity === 'high') {
            statusLabel = 'Critical';   statusClass = 'critical';
        } else if (severity === 'medium') {
            statusLabel = 'Advisory';   statusClass = 'advisory';
        } else {
            statusLabel = 'Healthy';    statusClass = 'healthy';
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
            conversationHistory.push({ role: 'user',  content: message });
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
