'use strict';
(function () {
  var OUTLOOK = /^o=(A[AQ]Mk[A-Za-z0-9_=-]{16,508})\.[0-9a-f]{32}$/;
  var GMAIL = /^g=([0-9a-f]{10,16})\.([0-9a-f]{10,16})\.([A-Za-z0-9._+-]{1,64}@[A-Za-z0-9.-]{3,253})\.[0-9a-f]{32}$/;
  var ZHDAT = 2500;
  function el(id) { return document.getElementById(id); }

  var hvost = '';
  try { hvost = decodeURIComponent(String(location.hash || '').slice(1)); } catch (e) { hvost = ''; }
  var o = OUTLOOK.exec(hvost), g = GMAIL.exec(hvost), imya, prilozhenie, brauzer;
  if (o) {
    imya = 'Outlook';
    prilozhenie = 'ms-outlook://emails/message/open?restID=' + encodeURIComponent(o[1]);
    brauzer = 'https://outlook.office365.com/owa/?ItemID=' +
      encodeURIComponent(o[1].replace(/-/g, '/').replace(/_/g, '+')) + '&exvsurl=1&viewmodel=ReadMessageItem';
  } else if (g) {
    imya = 'Gmail';
    prilozhenie = 'googlegmail://conversation/?conversationID=thread-f:' + BigInt('0x' + g[2]).toString() +
      '&account=' + encodeURIComponent(g[3]);
    brauzer = 'https://mail.google.com/mail/u/0/#all/' + g[1];
  } else {
    el('oshibka').hidden = false;
    return;
  }

  var ua = navigator.userAgent || '';
  if (!/iPhone|iPad|iPod/.test(ua) && !(/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
    location.replace(brauzer);
    return;
  }

  el('zagolovok').textContent = 'Открываю письмо в ' + imya;
  el('app').textContent = 'Открыть в ' + imya;
  el('app').href = prilozhenie;
  el('web').href = brauzer;
  el('gotovo').hidden = false;

  var ushli = false;
  document.addEventListener('visibilitychange', function () { if (document.hidden) ushli = true; });
  location.href = prilozhenie;
  var most = window.webkit && window.webkit.messageHandlers;
  if (most && most.performAction) {
    setTimeout(function () { if (!ushli && !document.hidden) location.replace(brauzer); }, ZHDAT);
  }
})();
