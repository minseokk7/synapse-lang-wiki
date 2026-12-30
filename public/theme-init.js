// Synchronous pre-paint chassis theme loader (CSP script-src 'self' compliant, 0ms FOUC)
(function () {
  try {
    var saved = window.localStorage.getItem('synapse-lang-site:theme');
    if (saved === 'espresso') {
      document.documentElement.setAttribute('data-theme', 'espresso');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', '#0e1116');
    }
  } catch (_) {
    // 스토리지 접근 불가 환경에서는 기본 Warm Braun 섀시 유지
  }
})();
