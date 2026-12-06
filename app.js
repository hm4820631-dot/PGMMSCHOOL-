/* app.js
   Starts the app. Loads pictures set in config.js. */
const lg=document.getElementById('logo');if(lg)lg.src=IMG.logo;
document.documentElement.style.setProperty('--img-banner',`url(${IMG.banner})`);
init();
