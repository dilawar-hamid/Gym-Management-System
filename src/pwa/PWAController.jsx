import { useEffect, useState } from 'react';

import { useRegisterSW } from 'virtual:pwa-register/react';

import {
  Download,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  X
} from 'lucide-react';

import './PWAController.css';


function PWAController() {
  const [isOnline, setIsOnline] = useState(
    () => typeof navigator === 'undefined' || navigator.onLine
  );

  const [networkRestored, setNetworkRestored] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [swRegistration, setSwRegistration] = useState(null);

  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker
  } = useRegisterSW({
    immediate: true,

    onRegisteredSW(_swUrl, registration) {
      setSwRegistration(registration || null);
    },

    onRegisterError(error) {
      console.error('PWA service worker registration failed:', error);
    }
  });


  /* =====================================
     NETWORK STATUS
  ===================================== */

  useEffect(() => {
    let restoredTimer;

    const handleOnline = () => {
      setIsOnline(true);
      setNetworkRestored(true);

      window.clearTimeout(restoredTimer);

      restoredTimer = window.setTimeout(() => {
        setNetworkRestored(false);
      }, 3500);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setNetworkRestored(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.clearTimeout(restoredTimer);
    };
  }, []);


  /* =====================================
     INSTALL PROMPT
  ===================================== */

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    setIsInstalled(standalone);

    const handleInstallPrompt = (event) => {
      event.preventDefault();

      setDeferredPrompt(event);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener(
      'beforeinstallprompt',
      handleInstallPrompt
    );

    window.addEventListener(
      'appinstalled',
      handleInstalled
    );

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleInstallPrompt
      );

      window.removeEventListener(
        'appinstalled',
        handleInstalled
      );
    };
  }, []);


  const handleInstall = async () => {
    if (!deferredPrompt) return;

    try {
      const promptEvent = deferredPrompt;

      await promptEvent.prompt();

      const result = await promptEvent.userChoice;

      if (result?.outcome === 'accepted') {
        setIsInstalled(true);
      }

      setDeferredPrompt(null);

    } catch (error) {
      console.error('Unable to open PWA install prompt:', error);
      setDeferredPrompt(null);
    }
  };


  /* =====================================
     SERVICE WORKER UPDATE CHECK
  ===================================== */

  useEffect(() => {
    if (!swRegistration) return;

    const checkForUpdates = () => {
      if (!navigator.onLine || swRegistration.installing) {
        return;
      }

      swRegistration.update().catch((error) => {
        console.warn('PWA update check failed:', error);
      });
    };

    const intervalId = window.setInterval(
      checkForUpdates,
      60 * 60 * 1000
    );

    window.addEventListener('focus', checkForUpdates);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', checkForUpdates);
    };
  }, [swRegistration]);


  /* =====================================
     APPLY UPDATE
  ===================================== */

  const handleUpdate = async () => {
    try {
      await updateServiceWorker(true);
    } catch (error) {
      console.error('Unable to apply PWA update:', error);
    }
  };


  return (
    <div className="pwa-ui-stack" aria-live="polite">

      {!isOnline && (
        <div className="pwa-message pwa-offline-message" role="status">
          <WifiOff size={18} />

          <div>
            <strong>You're offline</strong>
            <span>
              Cached app content is available.
            </span>
          </div>
        </div>
      )}


      {networkRestored && isOnline && (
        <div className="pwa-message pwa-online-message" role="status">
          <CheckCircle2 size={18} />

          <div>
            <strong>Back online</strong>
            <span>Your connection has been restored.</span>
          </div>

          <button
            type="button"
            onClick={() => setNetworkRestored(false)}
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      )}


      {offlineReady && (
        <div className="pwa-message pwa-ready-message" role="status">
          <CheckCircle2 size={18} />

          <div>
            <strong>App ready for offline use</strong>
            <span>The application shell has been cached.</span>
          </div>

          <button
            type="button"
            onClick={() => setOfflineReady(false)}
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      )}


      {needRefresh && (
        <div className="pwa-message pwa-update-message" role="status">
          <RefreshCw size={18} />

          <div>
            <strong>Update available</strong>
            <span>A newer version of the app is ready.</span>
          </div>

          <button
            type="button"
            className="pwa-action-button"
            onClick={handleUpdate}
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => setNeedRefresh(false)}
            aria-label="Dismiss update"
          >
            <X size={16} />
          </button>
        </div>
      )}


      {deferredPrompt && !isInstalled && (
        <button
          type="button"
          className="pwa-install-button"
          onClick={handleInstall}
        >
          <Download size={18} />
          Install Gym Manager
        </button>
      )}

    </div>
  );
}

export default PWAController;