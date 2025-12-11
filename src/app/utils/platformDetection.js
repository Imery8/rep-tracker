/**
 * Utility function to detect if the app is running on iOS
 * @returns {boolean} True if running on iOS
 */
export function isIOS() {
  if (typeof window === 'undefined') return false;
  
  const userAgent = navigator.userAgent.toLowerCase();
  const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
  const isSafari = /safari/.test(userAgent) && !/chrome/.test(userAgent);
  
  return isIOSDevice && isSafari;
}

/**
 * Utility function to get platform-specific styles
 * @param {Object} webStyles - Styles for web version
 * @param {Object} iosStyles - Styles for iOS version
 * @returns {Object} Platform-appropriate styles
 */
export function getPlatformStyles(webStyles = {}, iosStyles = {}) {
  if (typeof window === 'undefined') return webStyles;
  
  const userAgent = navigator.userAgent.toLowerCase();
  const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
  const isSafari = /safari/.test(userAgent) && !/chrome/.test(userAgent);
  
  return (isIOSDevice && isSafari) ? iosStyles : webStyles;
}

/**
 * Utility function to get platform-specific className
 * @param {string} webClass - CSS class for web version
 * @param {string} iosClass - CSS class for iOS version
 * @returns {string} Platform-appropriate CSS class
 */
export function getPlatformClass(webClass = '', iosClass = '') {
  if (typeof window === 'undefined') return webClass;
  
  const userAgent = navigator.userAgent.toLowerCase();
  const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
  const isSafari = /safari/.test(userAgent) && !/chrome/.test(userAgent);
  
  return (isIOSDevice && isSafari) ? iosClass : webClass;
} 