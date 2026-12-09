const siteLanguage = document.documentElement.lang;
const siteMessages = {
  "Bagian mana dari visi yang perlu diperjelas atau dipertegas?": {
    "en": "What part of the vision should be clearer?",
    "nl": "Welk deel van de visie kan duidelijker?"
  },
  "Sebutkan nomor misi dan perubahan yang kamu usulkan.": {
    "en": "Mention the priority number and the change you propose.",
    "nl": "Noem het nummer van de prioriteit en je voorgestelde wijziging."
  },
  "Sebutkan nama pilar dan usulan untuk memperjelas arahnya.": {
    "en": "Name the pillar and suggest how to make its direction clearer.",
    "nl": "Noem de pijler en geef aan hoe de richting duidelijker kan worden."
  },
  "Bagian mana dari tagline yang perlu diperkuat? Kamu juga bisa mengusulkan redaksi.": {
    "en": "How could the tagline be stronger? You can suggest wording.",
    "nl": "Hoe kan de slogan sterker? Je kunt een formulering voorstellen."
  },
  "Apa yang perlu diperbaiki dari naskah secara keseluruhan?": {
    "en": "What would you like PPI Belanda to improve?",
    "nl": "Wat zou PPI Belanda volgens jou kunnen verbeteren?"
  },
  "Ceritakan perubahan yang ingin kamu lihat dan, jika ada, contoh konkretnya.": {
    "en": "Describe what you’d like to change and give an example if you can.",
    "nl": "Beschrijf wat je wilt veranderen en geef, als dat kan, een voorbeeld."
  },
  "Tulis sedikitnya 10 karakter selain spasi.": {
    "en": "Enter at least 10 characters excluding leading and trailing spaces.",
    "nl": "Voer minstens 10 tekens in, zonder spaties aan het begin en einde."
  },
  "Penyimpanan draf tidak tersedia di perangkat ini. Kamu masih bisa membuka WhatsApp.": {
    "en": "Draft storage is unavailable on this device. You can still open WhatsApp.",
    "nl": "Je kunt op dit apparaat geen concept opslaan. Je kunt WhatsApp wel openen."
  },
  "Halo Mirza, saya ingin memberi masukan tentang bagaimana PPI Belanda bisa menjadi lebih baik.": {
    "en": "Hi Mirza, I’d like to share a suggestion for improving PPI Belanda.",
    "nl": "Hoi Mirza, ik wil graag een voorstel delen om PPI Belanda te verbeteren."
  },
  "Topik: ": {
    "en": "Topic: ",
    "nl": "Onderwerp: "
  },
  "Lanjutkan animasi": {
    "en": "Resume animation",
    "nl": "Animatie hervatten"
  },
  "Jeda animasi": {
    "en": "Pause animation",
    "nl": "Animatie pauzeren"
  },
  "Slide ": {
    "en": "Slide ",
    "nl": "Dia "
  },
  " dari ": {
    "en": " of ",
    "nl": " van "
  },
  "Tautan perkenalan disalin.": {
    "en": "Introduction link copied.",
    "nl": "Link naar de kennismaking gekopieerd."
  },
  "Salin tautan perkenalan dari kolom di bawah.": {
    "en": "Copy the introduction link from the field below.",
    "nl": "Kopieer de link naar de kennismaking uit het veld hieronder."
  }
};
function siteText(message) {
  return siteMessages[message]?.[siteLanguage] ?? message;
}
function updateLanguageLinks() {
  for (const link of document.querySelectorAll('.language-switch a')) {
    const target = new URL(link.getAttribute('href'), location.href);
    target.hash = location.hash;
    link.href = target.href;
  }
}
updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);
