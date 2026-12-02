import { useEffect, useRef, useState, useCallback } from 'react';
import { getBuenosAiresDateInfo, ArgentinaDateInfo } from './calendarLogic';

/**
 * Intervalo de chequeo periódico en segundo plano (cada 30 minutos)
 * y enfriamiento mínimo entre consultas de red (5 minutos) al volver a la pestaña.
 */
const PERIODIC_CHECK_INTERVAL_MS = 30 * 60 * 1000;
const CLOCK_TICK_INTERVAL_MS = 60 * 1000;
const MIN_FETCH_COOLDOWN_MS = 5 * 60 * 1000;

/**
 * Extrae únicamente las rutas de los bundles compilados de producción (/assets/index-XXXX.js y .css).
 * Ignora scripts dinámicos o inyectados en tiempo de ejecución (como Statcounter o el cliente de Vite en dev)
 * para evitar falsos positivos y recargas en bucle.
 */
function extractProductionBundleSignature(html: string): string {
  const bundleMatches = Array.from(
    html.matchAll(/(?:src|href)=["']([^"']*\/assets\/index-[^"']+\.(?:js|css))["']/gi),
    (m) => m[1]
  );

  return bundleMatches.sort().join('|');
}

function getCurrentProductionBundleSignature(): string {
  if (typeof document === 'undefined') return '';

  const scripts = Array.from(document.querySelectorAll('script[src]'))
    .map((el) => el.getAttribute('src') || '')
    .filter((src) => /\/assets\/index-[^/]+\.js$/i.test(src));

  const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"][href]'))
    .map((el) => el.getAttribute('href') || '')
    .filter((href) => /\/assets\/index-[^/]+\.css$/i.test(href));

  return [...scripts, ...styles].sort().join('|');
}

export interface AutoRefreshState {
  dateInfo: ArgentinaDateInfo;
  updateAvailable: boolean;
  newDayUnlockedBanner: number | null;
  dismissNewDayBanner: () => void;
  triggerHardRefresh: () => void;
}

export function useAutoRefresh(options: {
  isReadingStory: boolean;
  isPlayingMusic: boolean;
}): AutoRefreshState {
  const { isReadingStory, isPlayingMusic } = options;

  const [dateInfo, setDateInfo] = useState<ArgentinaDateInfo>(() =>
    getBuenosAiresDateInfo()
  );
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [newDayUnlockedBanner, setNewDayUnlockedBanner] = useState<number | null>(null);

  const initialSignatureRef = useRef<string>('');
  const lastNetworkCheckRef = useRef<number>(0);
  const lastKnownDayRef = useRef<string>('');
  const isBusyRef = useRef<boolean>(false);

  useEffect(() => {
    isBusyRef.current = isReadingStory || isPlayingMusic;
  }, [isReadingStory, isPlayingMusic]);

  useEffect(() => {
    initialSignatureRef.current = getCurrentProductionBundleSignature();
    const initial = getBuenosAiresDateInfo();
    lastKnownDayRef.current = `${initial.year}-${initial.month}-${initial.day}`;
  }, []);

  const triggerHardRefresh = useCallback(() => {
    if (typeof window === 'undefined') return;
    // Evitar recargas en bucle: si ya recargamos en los últimos 60 segundos, no volver a recargar
    try {
      const lastReload = Number(sessionStorage.getItem('rz_last_auto_reload') || '0');
      if (Date.now() - lastReload < 60000) {
        setUpdateAvailable(false);
        return;
      }
      sessionStorage.setItem('rz_last_auto_reload', String(Date.now()));
    } catch {
      // ignore
    }
    window.location.reload();
  }, []);

  const dismissNewDayBanner = useCallback(() => {
    setNewDayUnlockedBanner(null);
  }, []);

  /**
   * 1. Actualiza la fecha/hora de Buenos Aires en memoria (sin recargar la página)
   * y detecta si cambió de día al cruzar la medianoche o al desbloquear el celular.
   */
  const syncArgentinaClock = useCallback((): boolean => {
    const freshDate = getBuenosAiresDateInfo();
    setDateInfo((prev) => {
      if (
        prev.year === freshDate.year &&
        prev.month === freshDate.month &&
        prev.day === freshDate.day &&
        prev.formattedTime === freshDate.formattedTime
      ) {
        return prev;
      }
      return freshDate;
    });

    const freshKey = `${freshDate.year}-${freshDate.month}-${freshDate.day}`;
    if (lastKnownDayRef.current && lastKnownDayRef.current !== freshKey) {
      lastKnownDayRef.current = freshKey;
      if (freshDate.month === 12 && freshDate.day >= 1 && freshDate.day <= 25) {
        setNewDayUnlockedBanner(freshDate.day);
      }
      return true;
    }
    lastKnownDayRef.current = freshKey;
    return false;
  }, []);

  /**
   * 2. Solo en compilaciones de producción (GitHub / Netlify, cuando !import.meta.env.DEV),
   * consulta silenciosamente index.html para verificar si cambió el hash del bundle compilado.
   */
  const checkServerForNewBuild = useCallback(
    async (forceNetwork = false) => {
      // En el entorno de desarrollo de AI Studio (import.meta.env.DEV) nunca hacer auto-reload
      if (import.meta.env.DEV || typeof window === 'undefined') return;

      const localSignature = initialSignatureRef.current;
      if (!localSignature) return;

      const now = Date.now();
      if (!forceNetwork && now - lastNetworkCheckRef.current < MIN_FETCH_COOLDOWN_MS) {
        return;
      }
      lastNetworkCheckRef.current = now;

      try {
        const res = await fetch(`${window.location.pathname}?_rz_check=${now}`, {
          method: 'GET',
          cache: 'no-store',
          headers: {
            pragma: 'no-cache',
            'cache-control': 'no-cache, no-store, must-revalidate'
          }
        });

        if (!res.ok) return;

        const html = await res.text();
        const remoteSignature = extractProductionBundleSignature(html);

        if (remoteSignature && localSignature !== remoteSignature) {
          if (!isBusyRef.current) {
            triggerHardRefresh();
          } else {
            setUpdateAvailable(true);
          }
        }
      } catch {
        // Silenciar errores de red si el visitante está temporalmente sin conexión
      }
    },
    [triggerHardRefresh]
  );

  // Si había una actualización pendiente mientras leía un cuento y ahora lo cerró, refrescar una sola vez
  useEffect(() => {
    if (updateAvailable && !isReadingStory && !isPlayingMusic) {
      triggerHardRefresh();
    }
  }, [updateAvailable, isReadingStory, isPlayingMusic, triggerHardRefresh]);

  useEffect(() => {
    // Reloj de Argentina cada 1 minuto
    const clockTimer = window.setInterval(() => {
      const dayChanged = syncArgentinaClock();
      if (dayChanged) {
        checkServerForNewBuild(true);
      }
    }, CLOCK_TICK_INTERVAL_MS);

    // Chequeo periódico de nueva versión durante el día (cada 30 minutos)
    const periodicBuildTimer = window.setInterval(() => {
      syncArgentinaClock();
      checkServerForNewBuild(true);
    }, PERIODIC_CHECK_INTERVAL_MS);

    // Al volver a la pestaña, desbloquear el celular o recuperar conexión
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        const dayChanged = syncArgentinaClock();
        checkServerForNewBuild(dayChanged);
      }
    };

    const handleOnline = () => {
      syncArgentinaClock();
      checkServerForNewBuild(true);
    };

    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);
    window.addEventListener('online', handleOnline);

    return () => {
      window.clearInterval(clockTimer);
      window.clearInterval(periodicBuildTimer);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      window.removeEventListener('online', handleOnline);
    };
  }, [syncArgentinaClock, checkServerForNewBuild]);

  return {
    dateInfo,
    updateAvailable,
    newDayUnlockedBanner,
    dismissNewDayBanner,
    triggerHardRefresh
  };
}
