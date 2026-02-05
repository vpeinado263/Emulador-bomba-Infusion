import { useRef, useCallback } from 'react';

const useBeepSound = () => {
  const audioContextRef = useRef(null);
  
  // Inicializar AudioContext solo cuando sea necesario
  const getAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  };

  const playBeep = useCallback((frequency = 800, duration = 200, type = 'sine') => {
    try {
      const audioContext = getAudioContext();
      
      // Si el contexto está suspendido (por políticas del navegador)
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }
      
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      // Configurar envolvente para sonido más natural
      const now = audioContext.currentTime;
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.1, now + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration / 1000);
      
      oscillator.start(now);
      oscillator.stop(now + duration / 1000);
      
      // Limpiar nodos después de terminar
      setTimeout(() => {
        oscillator.disconnect();
        gainNode.disconnect();
      }, duration + 50);
    } catch (error) {
      console.warn('No se pudo reproducir sonido:', error);
    }
  }, []);

  const playDoubleBeep = useCallback(() => {
    playBeep(800, 100);
    setTimeout(() => playBeep(800, 100), 300);
  }, [playBeep]);

  const playAlarmBeep = useCallback(() => {
    playBeep(1200, 300, 'square');
    setTimeout(() => playBeep(900, 300, 'square'), 400);
  }, [playBeep]);

  const playWarningBeep = useCallback(() => {
    playBeep(600, 150);
    setTimeout(() => playBeep(600, 150), 200);
    setTimeout(() => playBeep(600, 150), 400);
  }, [playBeep]);

  const playStartupBeep = useCallback(() => {
    playBeep(1000, 100);
    setTimeout(() => playBeep(1200, 100), 150);
    setTimeout(() => playBeep(800, 200), 300);
  }, [playBeep]);

  return {
    playBeep,
    playDoubleBeep,
    playAlarmBeep,
    playWarningBeep,
    playStartupBeep
  };
};

export default useBeepSound;
