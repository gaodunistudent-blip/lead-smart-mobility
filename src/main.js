import L from 'leaflet';
import markerIconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import markerIconUrl from 'leaflet/dist/images/marker-icon.png';
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './style.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIconRetinaUrl,
    iconUrl: markerIconUrl,
    shadowUrl: markerShadowUrl
});

window.L = L;

function loadClassicScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Unable to load ${src}`));
        document.body.appendChild(script);
    });
}

async function startApp() {
    await loadClassicScript('/i18n-global.js');
    await loadClassicScript('/lead-app.js');
    await loadClassicScript('/lead-assistant.js');
    window.initializeApp();
}

startApp().catch((error) => {
    console.error('LEAD failed to start:', error);
    const status = document.getElementById('app-startup-error');
    if (status) {
        status.hidden = false;
        status.textContent = `The app could not start: ${error.message}`;
    }
});

if ('serviceWorker' in navigator && (
    location.protocol === 'https:' ||
    ['localhost', '127.0.0.1'].includes(location.hostname)
)) {
    navigator.serviceWorker.register('/service-worker.js').catch((error) => {
        console.warn('LEAD offline app shell could not be cached:', error);
    });
}
