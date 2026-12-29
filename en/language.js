const alternate=document.querySelector('a.language')
function syncLanguageLink(){ alternate.hash=location.hash }
window.addEventListener('hashchange',syncLanguageLink)
syncLanguageLink()
