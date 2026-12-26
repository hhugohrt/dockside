// Page « Sécurité » en 6 langues. À mettre à jour à chaque version (chiffres VirusTotal dans grwoth-native/ANTIVIRUS.md).
// Règles : dire la vérité, ne jamais promettre « zéro alerte », ne jamais conseiller de couper un antivirus.
const LIST = require('./empreintes.json');
const T = {
 "en": {
  "slug": "security/",
  "kicker": "Security",
  "title": "Is Grwoth Interface safe? Antivirus alerts explained",
  "desc": "Why some antivirus programs flag Grwoth Interface, what the app really does on your PC, how to check your file and what to do if you get an alert.",
  "h1": "Security, <em>in plain words</em>",
  "lead": "Some antivirus programs have flagged Grwoth. Here is what we know, what we don’t, and how to check for yourself.",
  "now": "Where things stand",
  "nowP": [
   "<b>The version offered today is 1.7.70.</b> On December 26, 2026, 1 of the 69 antivirus engines on VirusTotal flagged it (Elastic).",
   "<b>We withdrew version 1.7.74.</b> 10 of 70 engines flagged it, including Microsoft Defender and Bitdefender. We reported it to both the same day as a likely mistake and are waiting for their answers.",
   "We checked that the file online is exactly the one we built, and we found no hidden code. Everything points to a false alarm, but only the antivirus companies can confirm it."
  ],
  "why": "Why it happens",
  "whyL": [
   "<b>The app is not signed yet.</b> Windows shows “Unknown publisher” because we don’t have a paid certificate.",
   "<b>It is new.</b> Few people have downloaded each version, so antivirus programs don’t know it.",
   "<b>It changes how Windows looks.</b> A dock that replaces the taskbar needs functions that some malware also uses."
  ],
  "does": "What Grwoth does on your PC",
  "doesL": [
   "<b>Starts with Windows,</b> if you want. Turn it off in Grwoth’s settings or in Windows’ startup apps, depending on your version.",
   "<b>Listens for keyboard shortcuts and the mouse</b> to open the menu or the volume bar. What you type is neither saved nor sent.",
   "<b>Hides the Windows taskbar</b> and puts it back when you quit or uninstall.",
   "<b>Connects to the internet</b> for updates, weather, lyrics, covers and similar features. One anonymous signal a day counts users: you can turn it off in Settings › General.",
   "<b>Installs without administrator rights,</b> for your account only."
  ],
  "alert": "If you get an alert",
  "alertL": [
   "<b>Don’t turn off your antivirus</b> and don’t add an exception.",
   "<b>Check that you downloaded from grwoth.io.</b> If the file came from anywhere else, delete it.",
   "<b>Compare the fingerprint</b> of your file with the list below. If it is different, delete the file.",
   "<b>Send us a screenshot</b> at <a href=\"mailto:hello@grwoth.io\">hello@grwoth.io</a> with the name of the antivirus and your version.",
   "In doubt, don’t install it and wait for our answer."
  ],
  "check": "Check your file",
  "checkP": "Open PowerShell in the folder of the file, then type this command. The result must match the line for your version, letter for letter.",
  "list": "Fingerprints (SHA-256)",
  "listP": "Upper or lower case makes no difference.",
  "ver": "Version",
  "limit": "We cannot promise that no antivirus will ever show an alert again. We can promise to tell you what we know.",
  "updated": "Updated on",
  "back": "Back to the home page",
  "off": "withdrawn"
 },
 "fr": {
  "slug": "fr/securite/",
  "kicker": "Sécurité",
  "title": "Grwoth Interface est-il sûr ? Les alertes d’antivirus expliquées",
  "desc": "Pourquoi certains antivirus signalent Grwoth Interface, ce que l’app fait vraiment sur ton PC, comment vérifier ton fichier et quoi faire en cas d’alerte.",
  "h1": "La sécurité, <em>simplement</em>",
  "lead": "Certains antivirus ont signalé Grwoth. Voici ce qu’on sait, ce qu’on ne sait pas, et comment vérifier par toi-même.",
  "now": "Où on en est",
  "nowP": [
   "<b>La version proposée aujourd’hui est la 1.7.70.</b> Le 26 décembre 2026, 1 des 69 antivirus de VirusTotal la signalait (Elastic).",
   "<b>On a retiré la version 1.7.74.</b> 10 antivirus sur 70 la signalaient, dont Microsoft Defender et Bitdefender. On l’a signalée aux deux le jour même comme une erreur probable, et on attend leurs réponses.",
   "On a vérifié que le fichier en ligne est exactement celui qu’on a fabriqué, et on n’a trouvé aucun code caché. Tout indique une fausse alerte, mais seuls les éditeurs d’antivirus peuvent le confirmer."
  ],
  "why": "Pourquoi ça arrive",
  "whyL": [
   "<b>L’app n’est pas encore signée.</b> Windows affiche « Éditeur inconnu », car on n’a pas de certificat payant.",
   "<b>Elle est récente.</b> Peu de gens ont téléchargé chaque version, donc les antivirus ne la connaissent pas.",
   "<b>Elle change l’apparence de Windows.</b> Un dock qui remplace la barre des tâches a besoin de fonctions que certains virus utilisent aussi."
  ],
  "does": "Ce que Grwoth fait sur ton PC",
  "doesL": [
   "<b>Il démarre avec Windows,</b> si tu veux. Ça se coupe dans les réglages de Grwoth ou dans les applications de démarrage de Windows, selon ta version.",
   "<b>Il écoute les raccourcis clavier et la souris</b> pour ouvrir le menu ou la barre de son. Ce que tu tapes n’est ni enregistré ni envoyé.",
   "<b>Il cache la barre des tâches de Windows,</b> et la remet quand tu quittes ou désinstalles.",
   "<b>Il se connecte à internet</b> pour les mises à jour, la météo, les paroles, les pochettes et d’autres fonctions du même genre. Un signal anonyme par jour compte les utilisateurs : tu peux le couper dans Réglages › Général.",
   "<b>Il s’installe sans droits d’administrateur,</b> pour ton compte seulement."
  ],
  "alert": "Si tu as une alerte",
  "alertL": [
   "<b>Ne coupe pas ton antivirus</b> et n’ajoute pas d’exception.",
   "<b>Vérifie que tu as téléchargé sur grwoth.io.</b> Si le fichier vient d’ailleurs, supprime-le.",
   "<b>Compare l’empreinte</b> de ton fichier avec la liste plus bas. Si elle est différente, supprime le fichier.",
   "<b>Envoie-nous une capture</b> à <a href=\"mailto:hello@grwoth.io\">hello@grwoth.io</a>, avec le nom de l’antivirus et ta version.",
   "Dans le doute, ne l’installe pas et attends notre réponse."
  ],
  "check": "Vérifier ton fichier",
  "checkP": "Ouvre PowerShell dans le dossier du fichier, puis tape cette commande. Le résultat doit être identique à la ligne de ta version, lettre pour lettre.",
  "list": "Les empreintes (SHA-256)",
  "listP": "Majuscules ou minuscules, peu importe.",
  "ver": "Version",
  "limit": "On ne peut pas promettre qu’aucun antivirus n’affichera plus jamais d’alerte. On peut promettre de te dire ce qu’on sait.",
  "updated": "Mis à jour le",
  "back": "Retour à l’accueil",
  "off": "retirée"
 },
 "es": {
  "slug": "es/seguridad/",
  "kicker": "Seguridad",
  "title": "¿Es seguro Grwoth Interface? Las alertas de antivirus, explicadas",
  "desc": "Por qué algunos antivirus marcan Grwoth Interface, qué hace realmente la app en tu PC, cómo comprobar tu archivo y qué hacer si recibes una alerta.",
  "h1": "La seguridad, <em>sin rodeos</em>",
  "lead": "Algunos antivirus han marcado Grwoth. Esto es lo que sabemos, lo que no, y cómo comprobarlo tú mismo.",
  "now": "La situación actual",
  "nowP": [
   "<b>La versión que ofrecemos hoy es la 1.7.70.</b> El 26 de diciembre de 2026, 1 de los 69 antivirus de VirusTotal la marcaba (Elastic).",
   "<b>Hemos retirado la versión 1.7.74.</b> La marcaban 10 de 70 antivirus, entre ellos Microsoft Defender y Bitdefender. Avisamos a ambos el mismo día de un probable error y esperamos sus respuestas.",
   "Hemos comprobado que el archivo en línea es exactamente el que creamos, y no hemos encontrado código oculto. Todo apunta a una falsa alarma, pero solo las empresas de antivirus pueden confirmarlo."
  ],
  "why": "Por qué ocurre",
  "whyL": [
   "<b>La app aún no está firmada.</b> Windows muestra «Editor desconocido» porque no tenemos un certificado de pago.",
   "<b>Es reciente.</b> Poca gente ha descargado cada versión, así que los antivirus no la conocen.",
   "<b>Cambia el aspecto de Windows.</b> Un dock que sustituye la barra de tareas necesita funciones que también usan algunos virus."
  ],
  "does": "Qué hace Grwoth en tu PC",
  "doesL": [
   "<b>Se inicia con Windows,</b> si quieres. Se desactiva en los ajustes de Grwoth o en las aplicaciones de inicio de Windows, según tu versión.",
   "<b>Escucha los atajos de teclado y el ratón</b> para abrir el menú o la barra de volumen. Lo que escribes no se guarda ni se envía.",
   "<b>Oculta la barra de tareas de Windows</b> y la devuelve al salir o desinstalar.",
   "<b>Se conecta a internet</b> para las actualizaciones, el tiempo, las letras, las carátulas y funciones similares. Una señal anónima al día cuenta los usuarios: puedes desactivarla en Ajustes › General.",
   "<b>Se instala sin permisos de administrador,</b> solo para tu cuenta."
  ],
  "alert": "Si recibes una alerta",
  "alertL": [
   "<b>No desactives tu antivirus</b> ni añadas una excepción.",
   "<b>Comprueba que lo descargaste en grwoth.io.</b> Si el archivo viene de otro sitio, elimínalo.",
   "<b>Compara la huella</b> de tu archivo con la lista de abajo. Si es distinta, elimina el archivo.",
   "<b>Envíanos una captura</b> a <a href=\"mailto:hello@grwoth.io\">hello@grwoth.io</a> con el nombre del antivirus y tu versión.",
   "Si tienes dudas, no lo instales y espera nuestra respuesta."
  ],
  "check": "Comprueba tu archivo",
  "checkP": "Abre PowerShell en la carpeta del archivo y escribe este comando. El resultado debe coincidir con la línea de tu versión, letra por letra.",
  "list": "Huellas (SHA-256)",
  "listP": "Da igual mayúsculas o minúsculas.",
  "ver": "Versión",
  "limit": "No podemos prometer que ningún antivirus vuelva a mostrar una alerta. Sí podemos prometer contarte lo que sabemos.",
  "updated": "Actualizado el",
  "back": "Volver al inicio",
  "off": "retirada"
 },
 "it": {
  "slug": "it/sicurezza/",
  "kicker": "Sicurezza",
  "title": "Grwoth Interface è sicuro? Gli avvisi degli antivirus spiegati",
  "desc": "Perché alcuni antivirus segnalano Grwoth Interface, cosa fa davvero l’app sul tuo PC, come controllare il file e cosa fare in caso di avviso.",
  "h1": "La sicurezza, <em>in parole semplici</em>",
  "lead": "Alcuni antivirus hanno segnalato Grwoth. Ecco cosa sappiamo, cosa non sappiamo e come controllare da te.",
  "now": "A che punto siamo",
  "nowP": [
   "<b>La versione offerta oggi è la 1.7.70.</b> Il 26 dicembre 2026 la segnalava 1 dei 69 antivirus di VirusTotal (Elastic).",
   "<b>Abbiamo ritirato la versione 1.7.74.</b> La segnalavano 10 antivirus su 70, tra cui Microsoft Defender e Bitdefender. Lo stesso giorno l’abbiamo segnalata a entrambi come probabile errore e aspettiamo le loro risposte.",
   "Abbiamo verificato che il file online è esattamente quello che abbiamo creato, e non abbiamo trovato codice nascosto. Tutto fa pensare a un falso allarme, ma solo le aziende di antivirus possono confermarlo."
  ],
  "why": "Perché succede",
  "whyL": [
   "<b>L’app non è ancora firmata.</b> Windows mostra «Autore sconosciuto» perché non abbiamo un certificato a pagamento.",
   "<b>È recente.</b> Poche persone hanno scaricato ogni versione, quindi gli antivirus non la conoscono.",
   "<b>Cambia l’aspetto di Windows.</b> Un dock che sostituisce la barra delle applicazioni ha bisogno di funzioni usate anche da alcuni virus."
  ],
  "does": "Cosa fa Grwoth sul tuo PC",
  "doesL": [
   "<b>Si avvia con Windows,</b> se vuoi. Si disattiva nelle impostazioni di Grwoth o nelle app di avvio di Windows, secondo la versione.",
   "<b>Ascolta le scorciatoie da tastiera e il mouse</b> per aprire il menu o la barra del volume. Ciò che scrivi non viene salvato né inviato.",
   "<b>Nasconde la barra delle applicazioni di Windows</b> e la rimette quando esci o disinstalli.",
   "<b>Si connette a internet</b> per aggiornamenti, meteo, testi, copertine e funzioni simili. Un segnale anonimo al giorno conta gli utenti: puoi disattivarlo in Impostazioni › Generali.",
   "<b>Si installa senza diritti di amministratore,</b> solo per il tuo account."
  ],
  "alert": "Se ricevi un avviso",
  "alertL": [
   "<b>Non disattivare l’antivirus</b> e non aggiungere eccezioni.",
   "<b>Controlla di averlo scaricato da grwoth.io.</b> Se il file viene da un altro sito, eliminalo.",
   "<b>Confronta l’impronta</b> del tuo file con l’elenco qui sotto. Se è diversa, elimina il file.",
   "<b>Inviaci uno screenshot</b> a <a href=\"mailto:hello@grwoth.io\">hello@grwoth.io</a> con il nome dell’antivirus e la tua versione.",
   "Nel dubbio, non installarlo e aspetta la nostra risposta."
  ],
  "check": "Controlla il tuo file",
  "checkP": "Apri PowerShell nella cartella del file e scrivi questo comando. Il risultato deve corrispondere alla riga della tua versione, lettera per lettera.",
  "list": "Impronte (SHA-256)",
  "listP": "Maiuscole o minuscole, non fa differenza.",
  "ver": "Versione",
  "limit": "Non possiamo promettere che nessun antivirus mostrerà più un avviso. Possiamo promettere di dirti ciò che sappiamo.",
  "updated": "Aggiornato il",
  "back": "Torna alla home",
  "off": "ritirata"
 },
 "de": {
  "slug": "de/sicherheit/",
  "kicker": "Sicherheit",
  "title": "Ist Grwoth Interface sicher? Virenwarnungen erklärt",
  "desc": "Warum manche Virenscanner Grwoth Interface melden, was die App auf deinem PC wirklich macht, wie du deine Datei prüfst und was du bei einer Warnung tun solltest.",
  "h1": "Sicherheit, <em>einfach erklärt</em>",
  "lead": "Einige Virenscanner haben Grwoth gemeldet. Hier steht, was wir wissen, was wir nicht wissen und wie du es selbst prüfst.",
  "now": "Aktueller Stand",
  "nowP": [
   "<b>Aktuell bieten wir Version 1.7.70 an.</b> Am 26. Dezember 2026 meldete sie 1 von 69 Virenscannern auf VirusTotal (Elastic).",
   "<b>Version 1.7.74 haben wir zurückgezogen.</b> 10 von 70 Scannern meldeten sie, darunter Microsoft Defender und Bitdefender. Wir haben sie noch am selben Tag bei beiden als wahrscheinlichen Fehler gemeldet und warten auf Antwort.",
   "Wir haben geprüft, dass die Datei online genau die ist, die wir erstellt haben, und keinen versteckten Code gefunden. Alles deutet auf einen Fehlalarm hin, aber nur die Antivirus-Hersteller können das bestätigen."
  ],
  "why": "Warum das passiert",
  "whyL": [
   "<b>Die App ist noch nicht signiert.</b> Windows zeigt „Unbekannter Herausgeber“, weil wir kein kostenpflichtiges Zertifikat haben.",
   "<b>Sie ist neu.</b> Jede Version wurde nur von wenigen Leuten geladen, deshalb kennen Virenscanner sie nicht.",
   "<b>Sie verändert das Aussehen von Windows.</b> Ein Dock, das die Taskleiste ersetzt, braucht Funktionen, die auch manche Viren nutzen."
  ],
  "does": "Was Grwoth auf deinem PC macht",
  "doesL": [
   "<b>Startet mit Windows,</b> wenn du willst. Abschalten lässt sich das je nach Version in den Grwoth-Einstellungen oder in den Autostart-Apps von Windows.",
   "<b>Achtet auf Tastenkürzel und die Maus,</b> um das Menü oder die Lautstärkeleiste zu öffnen. Was du tippst, wird weder gespeichert noch gesendet.",
   "<b>Blendet die Windows-Taskleiste aus</b> und stellt sie beim Beenden oder Deinstallieren wieder her.",
   "<b>Verbindet sich mit dem Internet</b> für Updates, Wetter, Songtexte, Cover und ähnliche Funktionen. Ein anonymes Signal pro Tag zählt die Nutzer: Du kannst es unter Einstellungen › Allgemein ausschalten.",
   "<b>Installiert sich ohne Administratorrechte,</b> nur für dein Konto."
  ],
  "alert": "Wenn du eine Warnung bekommst",
  "alertL": [
   "<b>Schalte deinen Virenscanner nicht aus</b> und füge keine Ausnahme hinzu.",
   "<b>Prüfe, ob du von grwoth.io geladen hast.</b> Kommt die Datei von woanders, lösche sie.",
   "<b>Vergleiche den Fingerabdruck</b> deiner Datei mit der Liste unten. Ist er anders, lösche die Datei.",
   "<b>Schick uns einen Screenshot</b> an <a href=\"mailto:hello@grwoth.io\">hello@grwoth.io</a>, mit dem Namen des Virenscanners und deiner Version.",
   "Im Zweifel installiere sie nicht und warte auf unsere Antwort."
  ],
  "check": "Deine Datei prüfen",
  "checkP": "Öffne PowerShell im Ordner der Datei und gib diesen Befehl ein. Das Ergebnis muss Zeichen für Zeichen mit der Zeile deiner Version übereinstimmen.",
  "list": "Fingerabdrücke (SHA-256)",
  "listP": "Groß- oder Kleinschreibung spielt keine Rolle.",
  "ver": "Version",
  "limit": "Wir können nicht versprechen, dass nie wieder ein Virenscanner warnt. Wir können versprechen, dir zu sagen, was wir wissen.",
  "updated": "Aktualisiert am",
  "back": "Zurück zur Startseite",
  "off": "zurückgezogen"
 },
 "zh": {
  "slug": "zh/anquan/",
  "kicker": "安全",
  "title": "Grwoth Interface 安全吗？杀毒软件警告说明",
  "desc": "为什么有些杀毒软件会对 Grwoth Interface 发出警告、应用在你的电脑上到底做了什么、如何核对文件，以及收到警告时该怎么办。",
  "h1": "安全问题，<em>直接说清楚</em>",
  "lead": "有些杀毒软件对 Grwoth 发出了警告。这里说明我们知道什么、不知道什么，以及你如何自己核对。",
  "now": "目前的情况",
  "nowP": [
   "<b>目前提供的版本是 1.7.70。</b>2026 年 12 月 26 日，VirusTotal 上 69 款杀毒引擎中有 1 款（Elastic）报告了它。",
   "<b>我们已撤回 1.7.74 版本。</b>70 款引擎中有 10 款报告了它，包括 Microsoft Defender 和 Bitdefender。我们当天就向这两家提交了可能误报的说明，正在等待答复。",
   "我们确认了线上文件与我们制作的文件完全一致，也没有发现任何隐藏代码。种种迹象表明这是误报，但只有杀毒软件厂商才能确认。"
  ],
  "why": "为什么会这样",
  "whyL": [
   "<b>应用尚未签名。</b>我们还没有付费证书，所以 Windows 会显示“未知发布者”。",
   "<b>应用还很新。</b>每个版本的下载人数不多，杀毒软件还不认识它。",
   "<b>它会改变 Windows 的外观。</b>替换任务栏的程序坞需要用到一些病毒也会使用的功能。"
  ],
  "does": "Grwoth 在你的电脑上做什么",
  "doesL": [
   "<b>随 Windows 启动，</b>由你决定。根据版本不同，可在 Grwoth 设置或 Windows 的启动应用中关闭。",
   "<b>监听快捷键和鼠标，</b>用来打开菜单或音量条。你输入的内容不会被保存，也不会被发送。",
   "<b>隐藏 Windows 任务栏，</b>退出或卸载时会恢复。",
   "<b>连接互联网，</b>用于更新、天气、歌词、封面等功能。每天一次匿名信号用于统计用户数量，可在“设置 › 通用”中关闭。",
   "<b>安装时不需要管理员权限，</b>只对你的账户生效。"
  ],
  "alert": "如果收到警告",
  "alertL": [
   "<b>不要关闭杀毒软件，</b>也不要添加例外。",
   "<b>确认文件是从 grwoth.io 下载的。</b>如果来自其他地方，请删除。",
   "<b>将文件的指纹</b>与下面的列表对比。如果不同，请删除文件。",
   "<b>把截图发给我们：</b><a href=\"mailto:hello@grwoth.io\">hello@grwoth.io</a>，并注明杀毒软件名称和你的版本。",
   "如有疑问，请先不要安装，等待我们的回复。"
  ],
  "check": "核对你的文件",
  "checkP": "在文件所在的文件夹中打开 PowerShell，输入以下命令。结果必须与你的版本那一行逐字相同。",
  "list": "指纹（SHA-256）",
  "listP": "大小写不影响。",
  "ver": "版本",
  "limit": "我们无法保证今后不再有任何杀毒软件发出警告，但我们保证会把知道的告诉你。",
  "updated": "更新于",
  "back": "返回首页",
  "off": "已撤回"
 }
};
const num = (v) => v.split('.').reduce((a, n) => a * 1000 + +n, 0);
/** Corps de la page ; `ver` : version proposée. `off` dans empreintes.json : version retirée, gardée pour ceux qui l'ont */
function body(l, ver) {
  const t = T[l], ul = (a, tag = 'ul') => `<${tag}>${a.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
  const rows = [...LIST].sort((a, b) => num(b.v) - num(a.v));
  const file = (rows.find((x) => x.v === ver) || { file: 'Grwoth-Interface-Setup.exe' }).file;
  return `<h2>${t.now}</h2>${t.nowP.map((p) => `<p>${p}</p>`).join('')}
<h2>${t.alert}</h2>${ul(t.alertL, 'ol')}
<h2>${t.check}</h2><p>${t.checkP}</p><pre class="sec-cmd"><code>Get-FileHash .\\${file}</code></pre>
<h2>${t.does}</h2>${ul(t.doesL)}
<h2>${t.why}</h2>${ul(t.whyL)}
<h2>${t.list}</h2><p>${t.listP}</p>
<dl class="sec-list">${rows.map((x) => `<div><dt>${t.ver} ${x.v}${x.off ? ` (${t.off})` : ''}<small>${x.file} · <a href="https://www.virustotal.com/gui/file/${x.sha256}" rel="noopener nofollow">VirusTotal</a></small></dt><dd><code>${x.sha256}</code></dd></div>`).join('')}</dl>
<p>${t.limit}</p>`;
}
module.exports = { T, body };
