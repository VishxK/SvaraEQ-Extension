(function () {
    if (window.svaraIsLoaded) return;
    window.svaraIsLoaded = true;


    const FREQUENCIES = [60, 230, 910, 3600, 14000];
    let audioCtx, source, gainNode;
    let filters = [];

    const container = document.createElement('div');
    container.innerHTML = `
        <div id="svara-eq-widget">
            <div class="svara-header">
                <span class="svara-title">Svara Hi-Fi EQ</span>
                <span id="svara-percent" class="svara-boost-badge">100%</span>
            </div>
            
            <div class="label">Master Volume</div>
            <input type="range" id="svara-slider" min="1" max="4" step="0.1" value="1">

            <div class="eq-container eq-vertical">
                ${FREQUENCIES.map((freq, i) => `
                    <div class="eq-band">
                        <input type="range" class="eq-slider eq-slider-vertical" data-index="${i}" min="-20" max="20" value="0">
                        <span class="eq-label">${freq < 1000 ? freq : freq / 1000 + 'k'}Hz</span>
                    </div>
                `).join('')}
            </div>
            <div class="svara-footer">5-Band Audio Enhancement Active</div>
        </div>
    `;
    document.body.appendChild(container);

    // 4. Audio Engine Logic
    function initAudio() {
        const video = document.querySelector('video');
        if (!video || audioCtx) return;

        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        source = audioCtx.createMediaElementSource(video);

        let lastNode = source;
        FREQUENCIES.forEach((freq) => {
            const filter = audioCtx.createBiquadFilter();
            filter.type = "peaking";
            filter.frequency.value = freq;
            filter.Q.value = 1;
            filter.gain.value = 0;

            lastNode.connect(filter);
            lastNode = filter;
            filters.push(filter);
        });

        gainNode = audioCtx.createGain();
        lastNode.connect(gainNode);
        gainNode.connect(audioCtx.destination);
    }

    // 5. Interaction Listeners
    const widget = document.getElementById('svara-eq-widget');

    function injectEQButton() {
        const actionBar = document.querySelector('#top-level-buttons-computed');
        if (!actionBar || actionBar.querySelector('#svara-eq-toggle')) return;

        const button = document.createElement('button');
        button.id = 'svara-eq-toggle';
        button.className = [
            'svara-eq-toggle',
            'yt-spec-button-shape-next',
            'yt-spec-button-shape-next--tonal',
            'yt-spec-button-shape-next--mono',
            'yt-spec-button-shape-next--size-m'
        ].join(' ');
        button.setAttribute('aria-label', 'EQ');
        button.innerHTML = '<span class="svara-eq-toggle__label">EQ</span>';
        button.addEventListener('click', () => {
            widget.classList.toggle('svara-show');
        });

        actionBar.appendChild(button);
    }

    injectEQButton();

    const buttonObserver = new MutationObserver(() => {
        injectEQButton();
    });
    buttonObserver.observe(document.body, { childList: true, subtree: true });

    setInterval(() => {
        injectEQButton();
    }, 2000);

    widget.addEventListener('mouseleave', () => {
        widget.classList.remove('svara-show');
    });


    document.getElementById('svara-slider').addEventListener('input', (e) => {
        initAudio();
        const val = parseFloat(e.target.value);
        const percentLabel = document.getElementById('svara-percent');
        percentLabel.innerText = Math.round(val * 100) + "%";

        if (val > 1) percentLabel.classList.add('is-boosted');
        else percentLabel.classList.remove('is-boosted');

        if (gainNode) gainNode.gain.value = val;
    });

    document.querySelectorAll('.eq-slider').forEach(slider => {
        slider.addEventListener('input', (e) => {
            initAudio();
            const index = e.target.dataset.index;
            const val = parseFloat(e.target.value);
            if (filters[index]) filters[index].gain.value = val;
        });
    });

    console.log("SvaraEQ: Engine successfully initialized.");
})();