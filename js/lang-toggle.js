/* lang-toggle.js — TaxTami English / Shona / Ndebele language toggle */

// Google Translate initialisation callback (called by element.js)
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'sn,nr',
        autoDisplay: false,
        multilanguagePage: false
    }, 'google_translate_element');
}

// Read the active language from the googtrans cookie
function getActiveLang() {
    var match = document.cookie.match(/googtrans=\/en\/([a-z]+)/);
    return match ? match[1] : 'en';
}

// Switch language — sets/clears the googtrans cookie then reloads
function setLang(lang) {
    if (lang === 'sn' || lang === 'nr') {
        document.cookie = 'googtrans=/en/' + lang + '; path=/';
        document.cookie = 'googtrans=/en/' + lang + '; path=/; domain=.' + location.hostname;
    } else {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + location.hostname;
    }
    location.reload();
}

// Highlight the correct button on page load
document.addEventListener('DOMContentLoaded', function () {
    var lang = getActiveLang();
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
});
