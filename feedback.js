const form = document.querySelector('#feedback-form');
const fields = document.querySelector('#feedback-fields');
const topic = document.querySelector('#topic');
const suggestion = document.querySelector('#suggestion');
const hint = document.querySelector('#topic-hint');
const count = document.querySelector('#character-count');
const status = document.querySelector('#feedback-status');
const draftNote = document.querySelector('#draft-note');
const storageKey = 'rumah-bersama-feedback-v1';

const prompts = {
  visi: siteText("Bagian mana dari visi yang perlu diperjelas atau dipertegas?"),
  misi: siteText("Sebutkan nomor misi dan perubahan yang kamu usulkan."),
  pilar: siteText("Sebutkan nama pilar dan usulan untuk memperjelas arahnya."),
  tagline: siteText("Bagian mana dari tagline yang perlu diperkuat? Kamu juga bisa mengusulkan redaksi."),
  umum: siteText("Apa yang perlu diperbaiki dari naskah secara keseluruhan?"),
};

function updateFields() {
  hint.textContent = prompts[topic.value] ?? siteText("Ceritakan perubahan yang ingin kamu lihat dan, jika ada, contoh konkretnya.");
  count.textContent = suggestion.value.length + ' / ' + suggestion.maxLength;
  suggestion.setCustomValidity(
    suggestion.value.length && suggestion.value.trim().length < suggestion.minLength
      ? siteText("Tulis sedikitnya 10 karakter selain spasi.")
      : ''
  );
}

function reportStorageUnavailable() {
  draftNote.textContent = siteText("Penyimpanan draf tidak tersedia di perangkat ini. Kamu masih bisa membuka WhatsApp.");
}

try {
  const draft = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
  if (draft && Object.hasOwn(prompts, draft.topic)) topic.value = draft.topic;
  if (typeof draft?.suggestion === 'string') suggestion.value = draft.suggestion.slice(0, suggestion.maxLength);
} catch {
  reportStorageUnavailable();
}

fields.disabled = false;
updateFields();

form.addEventListener('input', () => {
  status.textContent = '';
  updateFields();
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      topic: topic.value,
      suggestion: suggestion.value,
    }));
  } catch {
    reportStorageUnavailable();
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  updateFields();
  if (!form.reportValidity()) return;
  const message = [
    siteText("Halo Mirza, saya ingin memberi masukan tentang bagaimana PPI Belanda bisa menjadi lebih baik."),
    ...(topic.value ? [siteText("Topik: ") + topic.selectedOptions[0].textContent] : []),
    '',
    suggestion.value.trim(),
  ].join('\n');
  const whatsapp = new URL('https://wa.me/628212988794');
  whatsapp.searchParams.set('text', message);
  window.location.assign(whatsapp.href);
});
