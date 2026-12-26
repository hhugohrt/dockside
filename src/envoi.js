// Illustration de l'envoi vers le téléphone : dessinée en HTML et SVG, aux vraies mesures de l'app
// (île : island.rs paint_drop et paint_share ; page du téléphone : share.rs page). Les textes de l'île
// et du téléphone sont ceux de l'app, mot pour mot. Animation : main.js (« Envoi vers le téléphone »).
const T = {
  fr: { help: 'Aide', keys: 'Raccourcis', drop: 'Dépose ici', dropSub: 'pour l’envoyer sur ton téléphone', scan: 'Scanne avec ton téléphone', wifi: 'Même Wi-Fi que ce PC', opened: 'Ouvert sur le téléphone', got: 'Reçu sur le téléphone', sent: 'Envoyé depuis ton PC', stay: '1 fichier · reste sur le même Wi-Fi le temps de l’enregistrer', save: 'Enregistrer', file: 'portrait.jpg', size: '2,1 Mo', alt: 'Une photo glissée sur l’île de Grwoth, un QR code qui s’affiche, puis la photo reçue sur le téléphone', pause: 'Mettre l’animation en pause', play: 'Lancer l’animation' },
  en: { help: 'Help', keys: 'Shortcuts', drop: 'Drop here', dropSub: 'to send it to your phone', scan: 'Scan with your phone', wifi: 'Same Wi-Fi as this PC', opened: 'Opened on the phone', got: 'Received on the phone', sent: 'Sent from your PC', stay: '1 file · stay on the same Wi-Fi while you save it', save: 'Save', file: 'portrait.jpg', size: '2.1 MB', alt: 'A photo dropped on the Grwoth island, a QR code appearing, then the photo received on the phone', pause: 'Pause the animation', play: 'Play the animation' },
  es: { help: 'Ayuda', keys: 'Atajos', drop: 'Suéltalo aquí', dropSub: 'para enviarlo a tu teléfono', scan: 'Escanea con tu teléfono', wifi: 'Mismo Wi-Fi que este PC', opened: 'Abierto en el teléfono', got: 'Recibido en el teléfono', sent: 'Enviado desde tu PC', stay: '1 archivo · quédate en el mismo Wi-Fi mientras lo guardas', save: 'Guardar', file: 'retrato.jpg', size: '2,1 MB', alt: 'Una foto soltada en la isla de Grwoth, un código QR que aparece y la foto recibida en el móvil', pause: 'Pausar la animación', play: 'Reproducir la animación' },
  it: { help: 'Aiuto', keys: 'Scorciatoie', drop: 'Rilascia qui', dropSub: 'per inviarlo al tuo telefono', scan: 'Scansiona con il telefono', wifi: 'Stesso Wi-Fi di questo PC', opened: 'Aperto sul telefono', got: 'Ricevuto sul telefono', sent: 'Inviato dal tuo PC', stay: '1 file · resta sullo stesso Wi-Fi mentre lo salvi', save: 'Salva', file: 'ritratto.jpg', size: '2,1 MB', alt: 'Una foto rilasciata sull’isola di Grwoth, un codice QR che appare e la foto ricevuta sul telefono', pause: 'Metti in pausa l’animazione', play: 'Avvia l’animazione' },
  de: { help: 'Hilfe', keys: 'Kürzel', drop: 'Hier ablegen', dropSub: 'um es an dein Handy zu senden', scan: 'Mit dem Handy scannen', wifi: 'Gleiches WLAN wie dieser PC', opened: 'Auf dem Handy geöffnet', got: 'Auf dem Handy empfangen', sent: 'Von deinem PC gesendet', stay: '1 Datei · bleib im selben WLAN, bis es gespeichert ist', save: 'Speichern', file: 'portrait.jpg', size: '2,1 MB', alt: 'Ein Foto auf der Insel von Grwoth, ein QR-Code erscheint, dann kommt das Foto auf dem Handy an', pause: 'Animation anhalten', play: 'Animation abspielen' },
  zh: { help: '帮助', keys: '快捷键', drop: '拖放到这里', dropSub: '发送到你的手机', scan: '用手机扫描', wifi: '与此电脑连接同一 Wi-Fi', opened: '已在手机上打开', got: '手机已接收', sent: '来自你的电脑', stay: '1 个文件 · 保存期间请保持在同一 Wi-Fi', save: '保存', file: '人像.jpg', size: '2.1 MB', alt: '照片拖放到 Grwoth 顶部岛，出现二维码，随后手机收到照片', pause: '暂停动画', play: '播放动画' },
};
// Vrai QR code : il ouvre https://grwoth.io/
const QR = 'M0 0h7v1H0zM9 0h1v1H9zM11 0h1v1H11zM14 0h1v1H14zM16 0h1v1H16zM18,0 h7v1H18zM0 1h1v1H0zM6 1h1v1H6zM8 1h1v1H8zM16 1h1v1H16zM18 1h1v1H18zM24,1 h1v1H24zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM9 2h3v1H9zM13 2h2v1H13zM18 2h1v1H18zM20 2h3v1H20zM24,2 h1v1H24zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM8 3h5v1H8zM14 3h3v1H14zM18 3h1v1H18zM20 3h3v1H20zM24,3 h1v1H24zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM8 4h2v1H8zM11 4h1v1H11zM13 4h2v1H13zM16 4h1v1H16zM18 4h1v1H18zM20 4h3v1H20zM24,4 h1v1H24zM0 5h1v1H0zM6 5h1v1H6zM11 5h1v1H11zM13 5h2v1H13zM18 5h1v1H18zM24,5 h1v1H24zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18,6 h7v1H18zM8 7h1v1H8zM10 7h2v1H10zM14 7h1v1H14zM1 8h1v1H1zM3 8h4v1H3zM8 8h1v1H8zM10 8h5v1H10zM16 8h3v1H16zM20 8h2v1H20zM23 8h1v1H23zM1 9h3v1H1zM7 9h1v1H7zM9 9h1v1H9zM12 9h1v1H12zM14 9h2v1H14zM17 9h1v1H17zM19 9h5v1H19zM3 10h5v1H3zM10 10h1v1H10zM12 10h1v1H12zM14 10h2v1H14zM17 10h3v1H17zM21 10h1v1H21zM24,10 h1v1H24zM2 11h3v1H2zM7 11h2v1H7zM10 11h1v1H10zM12 11h1v1H12zM14 11h2v1H14zM17 11h1v1H17zM19 11h1v1H19zM21,11 h4v1H21zM0 12h1v1H0zM2 12h6v1H2zM10 12h2v1H10zM13 12h2v1H13zM16 12h1v1H16zM18 12h2v1H18zM24,12 h1v1H24zM0 13h4v1H0zM5 13h1v1H5zM7 13h3v1H7zM12 13h1v1H12zM15 13h1v1H15zM17 13h1v1H17zM20 13h1v1H20zM23 13h1v1H23zM0 14h3v1H0zM4 14h1v1H4zM6 14h1v1H6zM8 14h2v1H8zM11 14h1v1H11zM15 14h4v1H15zM20,14 h5v1H20zM0 15h1v1H0zM2 15h1v1H2zM5 15h1v1H5zM8 15h1v1H8zM13 15h1v1H13zM16 15h2v1H16zM19 15h1v1H19zM21 15h2v1H21zM24,15 h1v1H24zM0 16h1v1H0zM3 16h5v1H3zM9 16h2v1H9zM12 16h2v1H12zM16 16h5v1H16zM22 16h2v1H22zM8 17h4v1H8zM13 17h1v1H13zM16 17h1v1H16zM20 17h1v1H20zM22 17h2v1H22zM0 18h7v1H0zM10 18h1v1H10zM13 18h2v1H13zM16 18h1v1H16zM18 18h1v1H18zM20 18h1v1H20zM24,18 h1v1H24zM0 19h1v1H0zM6 19h1v1H6zM8 19h1v1H8zM10 19h1v1H10zM14 19h3v1H14zM20 19h1v1H20zM0 20h1v1H0zM2 20h3v1H2zM6 20h1v1H6zM8 20h1v1H8zM12 20h9v1H12zM24,20 h1v1H24zM0 21h1v1H0zM2 21h3v1H2zM6 21h1v1H6zM8 21h1v1H8zM12 21h1v1H12zM16 21h3v1H16zM23,21 h2v1H23zM0 22h1v1H0zM2 22h3v1H2zM6 22h1v1H6zM11 22h3v1H11zM17 22h1v1H17zM20,22 h5v1H20zM0 23h1v1H0zM6 23h1v1H6zM8 23h2v1H8zM13 23h1v1H13zM15 23h1v1H15zM19 23h2v1H19zM22,23 h3v1H22zM0 24h7v1H0zM9 24h1v1H9zM14 24h1v1H14zM16 24h1v1H16zM21 24h1v1H21zM24,24 h1v1H24z';
const PHONE = '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
const CHECK = '<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const ico = (p, c) => `<svg class="${c}" viewBox="0 0 24 24">${p}</svg>`;
const qr = '<span class="sd-qr"><svg viewBox="0 0 25 25" shape-rendering="crispEdges"><path d="' + QR + '"/></svg></span>';
const photo = '<img src="/envoi/portrait.webp" width="640" height="640" loading="lazy" decoding="async" draggable="false" alt="">';
const DOCK = ['chrome', 'discord', 'spotify', 'whatsapp', 'notion', 'vscode', 'chatgpt', 'claude'];

// Étapes : 1 repos, 2 glisser, 3 QR code, 4 scanné, 5 ouvert sur le téléphone, 6 reçu. Sans script : 5
exports.T = T;
exports.html = (l) => {
  const x = T[l];
  return `<div class="sd" id="sd" data-p="5" data-pause="${x.pause}" data-play="${x.play}">
      <div class="sd-stage"><div class="sd-in" role="img" aria-label="${x.alt}">
        <i class="sd-glow"></i>
        <div class="sd-stand"></div>
        <div class="sd-pc"><div class="sd-desk">
          <img class="sd-wall" src="/envoi/mer.webp" width="1600" height="900" loading="lazy" decoding="async" draggable="false" alt="">
          <div class="sd-bar"><img src="/g-white.png" width="13" height="13" alt=""><span>${x.help}</span><span>${x.keys}</span><b><svg viewBox="0 0 24 24"><path d="M2.5 9a14 14 0 0 1 19 0M5.8 12.6a9 9 0 0 1 12.4 0M9 16.2a4.4 4.4 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="19.4" r="1.5" fill="currentColor"/></svg>17:24</b></div>
          <div class="sd-dock">${DOCK.map((d) => `<i style="background-image:url(/icons/${d}.png?v=1)"></i>`).join('')}</div>
        </div></div>
        <div class="sd-file">${photo}<span>${x.file}</span></div>
        <div class="sd-isl"><div class="sd-clip">
          <div class="sd-drop"><i><u></u><u></u>${ico(PHONE + '<path class="sd-arrow" d="M12 7v6.4M9.6 11.2l2.4 2.4 2.4-2.4" stroke="currentColor" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', '')}</i><p><b>${x.drop}</b><span>${x.dropSub}</span></p></div>
          <div class="sd-share">${qr}<p><b>${x.scan}</b><strong>${x.file}</strong><span>${x.size}</span></p><em class="sd-s1">${x.wifi}</em><em class="sd-s2">${ico(PHONE, '')}${x.opened}</em><em class="sd-s3">${ico(CHECK, '')}${x.got}</em><svg class="sd-x" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></div>
        </div></div>
        <div class="sd-ph"><div class="sd-scr">
          <div class="sd-lock"><b>17:24</b></div>
          <div class="sd-cam"><div class="sd-view"><i></i>${qr}</div><div class="sd-aim"><i></i><i></i><i></i><i></i></div><span class="sd-chip"><img src="/g-white.png" width="12" height="12" alt="">Grwoth</span><i class="sd-shot"></i></div>
          <div class="sd-page"><b>${x.sent}</b><span>${x.stay.replace('Wi-Fi', 'Wi\u2011Fi')}</span><div class="sd-card">${photo}<div><p><b>${x.file}</b><span>${x.size}</span></p><i class="sd-btn">${x.save}<u></u></i></div></div></div>
        </div></div>
        <div class="sd-fly"><div>${photo}</div></div>
        <div class="sd-drag"><div>${photo}</div></div>
        <div class="sd-cur"><div><svg viewBox="0 0 24 24"><path d="M5 3l14.2 11.2-6.3.7 3.6 6.8-2.9 1.5-3.6-6.9L5 20.6z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg></div></div>
      </div></div>
      <button type="button" class="sd-play" aria-label="${x.pause}" hidden><svg viewBox="0 0 24 24"><path class="a" d="M8 6v12M16 6v12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path class="b" d="M8.5 5.8v12.4l10-6.2z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></button>
    </div>`;
};
