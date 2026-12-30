// Langue du cours : suit le réglage d'Horizon (localStorage g27ui.lang). En anglais, fiches SHEETS_EN + traduction de l'interface.
{
let L='fr';try{L=(JSON.parse(localStorage.getItem('g27ui')||'{}').lang)||'fr'}catch{}
window.HZ_EN=L==='en';window.HZ_LOC=HZ_EN?'en-GB':'fr-FR';
if(HZ_EN&&typeof SHEETS_EN!=='undefined'){SHEETS.length=0;SHEETS.push(...SHEETS_EN);document.documentElement.lang='en'}
if(HZ_EN){
const D={
'+ Page':'+ Page','+ Zone stylet':'+ Pen area','1. Crée un compte sur':'1. Create an account at','10 dernières années':'Last 10 years','2. Copie ta clé et colle-la ici.':'2. Copy your key and paste it here.',
'5 dernières années':'Last 5 years','Ajouter':'Add','Annuler':'Undo','Cahier vierge':'Blank notebook','Chercher':'Search','Clé':'Key','Clé OpenAlex':'OpenAlex key','Documents':'Documents','Doigt':'Finger',
'Effacer':'Clear','Elle reste sur cet appareil et n’est envoyée qu’à OpenAlex.':'It stays on this device and is only sent to OpenAlex.','Encre':'Ink','Enregistrer':'Save','Expliquer avec Claude':'Explain with Claude',
'Exporter':'Export','Fermer':'Close','Fiches':'Sheets','Fin':'Thin','Gomme':'Eraser','HAL, en français':'HAL, in French','Importer un PDF':'Import a PDF',
'Les PDF restent sur cet appareil. Exporte ceux que tu veux garder ailleurs.':'PDFs stay on this device. Export the ones you want to keep elsewhere.','Lire':'Read','Mes notes':'My notes','Moyen':'Medium',
'NASA, rapports techniques':'NASA, technical reports','Notes':'Notes','OpenAlex est un catalogue mondial d’articles. La clé est un code gratuit qui permet de télécharger les PDF ici, environ 100 par jour.':'OpenAlex is a worldwide catalogue of articles. The key is a free code that lets you download PDFs here, about 100 a day.',
'Orange':'Orange','Plus cités':'Most cited','Plus pertinents':'Most relevant','Plus récents':'Newest','Précédent':'Previous','Revues scientifiques':'Scientific journals','Rose':'Pink','Résumer avec Claude':'Summarise with Claude',
'Stylo':'Pen','Suivant':'Next','Surligner':'Highlight','Texte':'Text','Texte à ajouter':'Text to add','Toutes les années':'All years','Turquoise':'Turquoise','arXiv, IA et physique':'arXiv, AI and physics','Épais':'Thick',
'Agrandir la zone de texte':'Enlarge the text area','Agrandir la zone stylet':'Enlarge the pen area','Base de documents':'Document database','Couleur':'Colour','Ex. : titanium fatigue crack':'E.g. titanium fatigue crack',
'Glisser pour changer la taille de la zone de texte':'Drag to resize the text area','Glisser pour changer la taille de la zone stylet':'Drag to resize the pen area','Glisser pour élargir la fiche ou les notes':'Drag to widen the sheet or the notes',
'Idée clé, chiffre à retenir, question…':'Key idea, number to remember, question…','Notes manuscrites':'Handwritten notes','Notes sur ce document':'Notes on this document','Période':'Period','Recherche':'Search',
'Réduire la zone de texte':'Shrink the text area','Réduire la zone stylet':'Shrink the pen area','Réglages des sources':'Source settings','Ta clé':'Your key','Tri':'Sort','Écris ce que tu retiens, sans regarder la fiche.':'Write what you remember, without looking at the sheet.','Épaisseur':'Thickness',
'Gardé sur cet appareil':'Kept on this device','Synchronisé':'Synced','Gardé ici, synchro à réessayer':'Kept here, sync will retry','Enregistré':'Saved','Teste-toi':'Test yourself',
'Réponds d’abord dans tes notes. Ouvre la réponse ensuite.':'Answer in your notes first. Then open the answer.','Voir la réponse':'See the answer','Masquer le stylet':'Hide the pen',
'La zone ne peut pas couper ce que tu as écrit.':'The area cannot cut through what you wrote.','Le doigt fait défiler, le stylet dessine.':'Your finger scrolls, the pen draws.','Rien à annuler.':'Nothing to undo.',
'Clé enregistrée sur cet appareil.':'Key saved on this device.','Clé retirée.':'Key removed.',
'Articles en accès libre publiés dans des revues reconnues. Les articles rétractés, c’est-à-dire annulés, sont exclus.':'Open-access articles published in recognised journals. Retracted (withdrawn) articles are excluded.',
'Rapports et articles de l’archive technique de la NASA. Certains sont anciens : regarde l’année.':'Reports and articles from NASA’s technical archive. Some are old: check the year.',
'Prépublications : textes mis en ligne avant relecture par d’autres chercheurs. À recouper.':'Preprints: texts posted before review by other researchers. Cross-check them.',
'Archive ouverte française : thèses, articles et communications.':'French open archive: theses, articles and conference papers.','Thèse':'Thesis','Mémoire':'Dissertation','Publié en revue':'Published in a journal',
'Rien trouvé. Essaie des mots anglais plus courts, sauf dans HAL.':'Nothing found. Try shorter English words, except in HAL.','Validée par un jury':'Approved by a jury','Relecture à vérifier':'Peer review to check',
'Résumé':'Abstract','Page officielle':'Official page','Plus de résultats':'More results','Limite gratuite atteinte ou clé refusée. Vérifie ta clé avec le bouton Clé, ou réessaie demain.':'Free limit reached or key refused. Check your key with the Key button, or try again tomorrow.',
'La base ne répond pas. Réessaie dans un instant.':'The database is not responding. Try again in a moment.','Tu es hors ligne. La recherche a besoin d’internet.':'You are offline. Search needs the internet.','Téléchargement…':'Downloading…',
'Le site bloque le téléchargement direct.':'The site blocks direct download.','2. Partager, puis Enregistrer dans Fichiers.':'2. Share, then Save to Files.','3. Reviens ici : Documents, puis Importer un PDF.':'3. Come back here: Documents, then Import a PDF.',
'Avec une clé OpenAlex gratuite, ce document peut se télécharger directement. Touche Clé en haut.':'With a free OpenAlex key, this document can be downloaded directly. Tap Key at the top.','Ouvre le PDF':'Open the PDF',
'Aucun document. Cherche un article ou importe un PDF.':'No documents. Search for an article or import a PDF.','Ouvrir et annoter':'Open and annotate','Ouvrir':'Open','Recherche en cours…':'Searching…','Retirer':'Remove','Supprimer':'Delete',
'Ce PDF ne s’ouvre pas. Essaie la page officielle.':'This PDF will not open. Try the official page.','Page blanche ajoutée.':'Blank page added.','Page retirée. Annuler la remet.':'Page removed. Undo brings it back.','Préparation…':'Preparing…',
'Enregistrer le PDF':'Save the PDF','Export impossible : ce PDF est sans doute protégé. Tes annotations restent ici.':'Export failed: this PDF is probably protected. Your notes stay here.'};
const P=[[/^Page (\d+) sur (\d+)$/,'Page $1 of $2'],[/^(.*) · du jour$/,'$1 · today'],[/^([\d  ,.]+) résultats$/,'$1 results'],[/^Supprimer la page (\d+)$/,'Delete page $1'],[/^Cité (.+)$/,'Cited $1'],[/^Aujourd’hui : (.+?) · Cette fiche : (.+?)( · chrono arrêté)?$/,(m,a,b,c)=>`Today: ${a} · This sheet: ${b}${c?' · timer stopped':''}`],[/^(.*) · chrono arrêté$/,'$1 · timer stopped']];
const tr=s=>{const t=s.trim();if(!t)return s;let r=D[t];if(r===undefined)for(const[re,to]of P)if(re.test(t)){r=t.replace(re,to);break}return r===undefined?s:s.replace(t,r)};
const AT=['placeholder','title','aria-label'];
const walk=n=>{if(n.nodeType===3){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}else walk2(n)};
const walk2=el=>{if(el.nodeType!==1)return;if(el.tagName==='TEXTAREA'||el.tagName==='SCRIPT'||el.tagName==='STYLE')return;
  for(const a of AT)if(el.hasAttribute(a)){const v=tr(el.getAttribute(a));if(v!==el.getAttribute(a))el.setAttribute(a,v)}
  for(const n of el.childNodes){if(n.nodeType===3){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}else walk2(n)}};
const go=()=>{walk2(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')walk(m.target);else if(m.type==='attributes')walk2(m.target);else for(const n of m.addedNodes)walk(n)}})
  .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT})};
if(document.body)go();else addEventListener('DOMContentLoaded',go);
}
}
