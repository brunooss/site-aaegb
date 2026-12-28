/**
 * Recebe os formulários do site da AAEGB, guarda na planilha e avisa por e-mail.
 * Instalação: veja README.md nesta pasta.
 */
const ASSOCIATION = 'aaegbissau@gmail.com';
const SCHOOL = 'aaegbbetelcacine@gmail.com';

// Uma aba por formulário. Nome desconhecido é recusado.
const TABS = {
  volunteer: 'Voluntários',
  team: 'Equipes',
  church: 'Igrejas',
  partner: 'Parcerias',
  student: 'Apadrinhamento',
  pray: 'Oração',
  abroad: 'Doação do exterior',
  article: 'Artigos',
};
// Acima disto, a resposta continua sendo guardada, mas o aviso por e-mail para.
const MAX_EMAILS_PER_HOUR = 20;
const MAX_ROWS_PER_HOUR = 500;

function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents);
    if (data.website) return reply(true); // robô: finge que aceitou
    const tab = Object.prototype.hasOwnProperty.call(TABS, data.form) ? TABS[data.form] : null;
    if (!tab || !Array.isArray(data.answers) || !data.answers.length || data.answers.length > 20) {
      return reply(false);
    }
    const answers = data.answers.map(([label, value]) => [
      String(label).slice(0, 100),
      String(value).slice(0, 10000),
    ]);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    let count;
    try {
      count = countThisHour();
      if (count > MAX_ROWS_PER_HOUR) return reply(false);
      const text = answers.map(([label, value]) => label + ': ' + value).join('\n');
      sheet(tab).appendRow([new Date(), String(data.language).slice(0, 5), 'Novo', safe(text)]);
    } finally {
      lock.releaseLock();
    }

    // A resposta já está guardada: uma falha no aviso não pode virar erro para a pessoa.
    if (count > MAX_EMAILS_PER_HOUR) return reply(true);
    try {
      MailApp.sendEmail(
        data.form === 'student' ? SCHOOL : ASSOCIATION,
        'Site da AAEGB: ' + tab,
        answers.map(([label, value]) => label + ': ' + value).join('\n'),
      );
    } catch (error) {
      console.error(error);
    }
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  }
}

function sheet(name) {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let tab = file.getSheetByName(name);
  if (!tab) {
    tab = file.insertSheet(name);
    tab.appendRow(['Data', 'Idioma', 'Situação', 'Respostas']);
    tab.setFrozenRows(1);
  }
  return tab;
}

/** Impede que uma resposta seja lida como fórmula pela planilha. */
function safe(text) {
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function countThisHour() {
  const cache = CacheService.getScriptCache();
  const key = 'h' + Math.floor(Date.now() / 3600000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 3600);
  return count;
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
