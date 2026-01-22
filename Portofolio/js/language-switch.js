document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selectedLanguage') || 'id';
    // Small delay to ensure translations are loaded if included via script tag synchronously
    setTimeout(() => changeLanguage(savedLang), 10);
});

function changeLanguage(lang) {
    localStorage.setItem('selectedLanguage', lang);

    // Update Text
    if (typeof translations === 'undefined') {
        console.error("Translations object not found!");
        return;
    }

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    // Update Active Button State
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('bg-sky-500', 'text-white', 'shadow-lg', 'shadow-sky-500/20');
            btn.classList.remove('bg-transparent', 'text-slate-400');
        } else {
            btn.classList.remove('bg-sky-500', 'text-white', 'shadow-lg', 'shadow-sky-500/20');
            btn.classList.add('bg-transparent', 'text-slate-400');
        }
    });
}
