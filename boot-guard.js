(function () {
  var failed = null;
  window.addEventListener('error', function (e) {
    if (!failed) failed = (e && (e.message || (e.error && e.error.message))) || 'خطأ غير معروف';
  });
  window.addEventListener('unhandledrejection', function (e) {
    if (!failed) failed = (e && e.reason && (e.reason.message || String(e.reason))) || 'خطأ غير معروف';
  });

  function showError(msg) {
    var boot = document.getElementById('boot');
    if (!boot) return;
    boot.classList.remove('hide');
    boot.innerHTML =
      '<div style="text-align:center;padding:24px;font-family:Cairo,Tahoma,sans-serif;direction:rtl">' +
      '<div style="font-size:40px;margin-bottom:12px">⚠️</div>' +
      '<div style="font-weight:800;font-size:18px;color:#f4f5fa;margin-bottom:8px">التطبيق مش قادر يفتح</div>' +
      '<div style="color:#9aa1b8;font-size:13px;line-height:1.7;max-width:300px;margin:0 auto 16px">' +
      'اقفل التطبيق وافتحه تاني. لو المشكلة فضلت، ابعتلي الرسالة اللي تحت.' +
      '</div>' +
      '<div style="direction:ltr;color:#ff9c9c;font-size:11px;background:#11131f;border:1px solid #2a2f45;' +
      'border-radius:12px;padding:10px;max-width:320px;margin:0 auto;word-break:break-word;text-align:left">' +
      String(msg).replace(/[<>&]/g, '') +
      '</div>' +
      '<button onclick="location.reload()" style="margin-top:18px;background:#7c5cff;color:#fff;border:0;' +
      'border-radius:14px;padding:12px 22px;font-size:15px;font-weight:700;font-family:inherit">حاول تاني</button>' +
      '</div>';
  }

  // لو React ما اشتغلش في ٩ ثواني، نعرض رسالة بدل شاشة سودة
  window.setTimeout(function () {
    var root = document.getElementById('root');
    if (root && root.children.length > 0) return;
    showError(failed || 'الصفحة محمّلتش. ممكن تكون نسخة قديمة متخزنة.');
  }, 9000);
})();
