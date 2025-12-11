"use client";
import { useState, useEffect } from 'react';

/**
 * Hook to detect if the app is running on iOS through Capacitor
 * @returns {Object} Platform detection object
 */
export function usePlatformDetection() {
  const [isIOS, setIsIOS] = useState(false);
  const [isCapacitor, setIsCapacitor] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const detectPlatform = async () => {
      try {
        // Check if Capacitor is available
        if (typeof window !== 'undefined' && window.Capacitor) {
          setIsCapacitor(true);
          
          // Check if we're on iOS
          const { Capacitor } = await import('@capacitor/core');
          const platform = Capacitor.getPlatform();
          setIsIOS(platform === 'ios');
        } else {
          // Fallback detection for iOS Safari
          const userAgent = navigator.userAgent.toLowerCase();
          const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
          const isSafari = /safari/.test(userAgent) && !/chrome/.test(userAgent);
          setIsIOS(isIOSDevice && isSafari);
        }
      } catch (error) {
        console.log('Platform detection error:', error);
        // Fallback to user agent detection
        const userAgent = navigator.userAgent.toLowerCase();
        const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
        const isSafari = /safari/.test(userAgent) && !/chrome/.test(userAgent);
        setIsIOS(isIOSDevice && isSafari);
      } finally {
        setIsReady(true);
      }
    };

    detectPlatform();
  }, []);

  return {
    isIOS,
    isCapacitor,
    isReady,
    isWeb: !isCapacitor
  };
} 