// loader.js - Global 2-second loading screen for page redirections

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject Loader CSS
    const style = document.createElement('style');
    style.innerHTML = `
        .global-loader-overlay {
            position: fixed;
            inset: 0;
            background: rgba(255, 255, 255, 0.95);
            z-index: 999999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
        }
        .global-loader-overlay.active {
            opacity: 1;
            pointer-events: auto;
        }
        .loader-spinner {
            width: 48px;
            height: 48px;
            border: 4px solid rgba(0, 176, 155, 0.2);
            border-top-color: #00b09b;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        .loader-text {
            margin-top: 16px;
            color: #333;
            font-family: 'Inter', sans-serif;
            font-weight: 600;
            font-size: 15px;
            letter-spacing: 0.5px;
        }
        @keyframes spin { 
            100% { transform: rotate(360deg); } 
        }
    `;
    document.head.appendChild(style);

    // 2. Inject Loader HTML
    const loaderDiv = document.createElement('div');
    loaderDiv.className = 'global-loader-overlay';
    loaderDiv.innerHTML = `
        <div class="loader-spinner"></div>
        <div class="loader-text">Loading...</div>
    `;
    document.body.appendChild(loaderDiv);

    // 3. Define Global Redirect Function
    window.redirectWithLoader = function (url) {
        loaderDiv.classList.add('active');
        setTimeout(() => {
            window.location.href = url;
        }, 2000);
    };

    // 4. Intercept common <a> tags
    document.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            // If it's a real link (not # or javascript) and not opening in new tab
            if (href && href !== '#' && !href.startsWith('javascript:') && a.target !== '_blank') {
                e.preventDefault();
                window.redirectWithLoader(href);
            }
        });
    });
});
