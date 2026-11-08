// Address is assembled at runtime so it isn't present in the raw HTML for scrapers.
const address = ['contact', 'kerxiangteh.com'].join('@');
const emailLink = document.querySelector('.email-link');
emailLink.href = 'mailto:' + address;
emailLink.textContent = address;
