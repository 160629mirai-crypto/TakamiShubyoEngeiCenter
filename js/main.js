// ========================================
// ハンバーガーメニュー
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('js-hamburger');
  const mobileMenu = document.getElementById('js-mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-active');
      mobileMenu.classList.toggle('is-open');

      // body のスクロールを制御
      if (mobileMenu.classList.contains('is-open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    // メニュー内のリンクをクリックしたら閉じる
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-active');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }
});

// ========================================
// スタート画面（オープニング演出）
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('js-start-overlay');
  const startBtn = document.getElementById('js-start-btn');
  const startIll = document.getElementById('js-start-ill');

  if (overlay && startBtn) {
    startBtn.addEventListener('click', () => {
      // 訪問済みフラグを保存（ブラウザを閉じるまで有効）
      try {
        sessionStorage.setItem('takami_started', 'true');
      } catch (e) {}

      // クリック時のバウンド演出
      startBtn.classList.add('is-clicked');
      if (startIll) {
        startIll.classList.add('is-jump');
      }

      // スッとフェードアウトして本編スタート
      setTimeout(() => {
        overlay.classList.add('is-hidden');
      }, 350);
    });
  }
});
