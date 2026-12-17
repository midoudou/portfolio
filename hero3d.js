// Floating code symbols with parallax, built with Three.js
(function () {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const hero = canvas.parentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.matchMedia('(max-width: 820px)').matches;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 14;

    const SYMBOLS = ['</>', '{ }', '( )', '[ ]', '=>', '&&', '//', '#', ';', '0 1', '++', '!='];
    const COUNT = isSmall ? 14 : 26;

    function cssColor(name, fallback) {
        const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        return v || fallback;
    }

    function makeTexture(text, color) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 256, 256);
        ctx.font = '600 110px "JetBrains Mono", ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = color;
        ctx.shadowBlur = 24;
        ctx.fillStyle = color;
        ctx.fillText(text, 128, 132);
        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        return tex;
    }

    const group = new THREE.Group();
    scene.add(group);

    const items = [];
    let accent = cssColor('--accent', '#3ddc97');
    let accent2 = cssColor('--accent-2', '#58a6ff');

    function build() {
        items.forEach(it => {
            group.remove(it.sprite);
            it.sprite.material.map.dispose();
            it.sprite.material.dispose();
        });
        items.length = 0;
        accent = cssColor('--accent', '#3ddc97');
        accent2 = cssColor('--accent-2', '#58a6ff');

        for (let i = 0; i < COUNT; i++) {
            const text = SYMBOLS[i % SYMBOLS.length];
            const color = i % 3 === 0 ? accent2 : accent;
            const material = new THREE.SpriteMaterial({
                map: makeTexture(text, color),
                transparent: true,
                depthWrite: false,
                opacity: 0.25 + Math.random() * 0.5
            });
            const sprite = new THREE.Sprite(material);

            // depth decides how strongly each symbol reacts to the pointer
            const depth = -8 + Math.random() * 14;
            const scale = 1.6 + Math.random() * 2.2;
            sprite.scale.set(scale, scale, 1);
            sprite.position.set(
                (Math.random() - 0.5) * 26,
                (Math.random() - 0.5) * 14,
                depth
            );
            group.add(sprite);
            items.push({
                sprite,
                depth,
                baseX: sprite.position.x,
                baseY: sprite.position.y,
                speed: 0.25 + Math.random() * 0.6,
                phase: Math.random() * Math.PI * 2,
                drift: 0.2 + Math.random() * 0.5
            });
        }
    }
    build();

    function resize() {
        const w = hero.clientWidth;
        const h = hero.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // Parallax input: mouse, touch and device tilt feed the same target
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    function setTarget(clientX, clientY) {
        const rect = hero.getBoundingClientRect();
        target.x = ((clientX - rect.left) / rect.width - 0.5) * 2;
        target.y = ((clientY - rect.top) / rect.height - 0.5) * 2;
    }
    window.addEventListener('pointermove', (e) => setTarget(e.clientX, e.clientY), { passive: true });
    window.addEventListener('deviceorientation', (e) => {
        if (e.gamma == null || e.beta == null) return;
        target.x = Math.max(-1, Math.min(1, e.gamma / 30));
        target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    }, { passive: true });

    // Subtle extra shift while scrolling past the hero
    let scrollShift = 0;
    window.addEventListener('scroll', () => {
        scrollShift = window.scrollY * 0.004;
    }, { passive: true });

    // Rebuild colours when the theme changes
    new MutationObserver(build).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });

    // Pause when the hero is off screen
    let visible = true;
    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
        }).observe(hero);
    }

    const clock = new THREE.Clock();

    function tick() {
        requestAnimationFrame(tick);
        if (!visible) return;

        const t = clock.getElapsedTime();
        current.x += (target.x - current.x) * 0.06;
        current.y += (target.y - current.y) * 0.06;

        items.forEach(it => {
            // closer symbols move more than far ones, which creates the parallax
            const strength = (it.depth + 10) * 0.12;
            const floatY = reduceMotion ? 0 : Math.sin(t * it.speed + it.phase) * it.drift;
            const floatX = reduceMotion ? 0 : Math.cos(t * it.speed * 0.7 + it.phase) * it.drift * 0.6;
            it.sprite.position.x = it.baseX + floatX - current.x * strength;
            it.sprite.position.y = it.baseY + floatY + current.y * strength + scrollShift * strength;
            it.sprite.material.rotation = reduceMotion ? 0 : Math.sin(t * it.speed * 0.5 + it.phase) * 0.25;
        });

        group.rotation.y = current.x * 0.08;
        group.rotation.x = current.y * 0.05;

        renderer.render(scene, camera);
    }
    tick();
})();
