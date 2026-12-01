/* menu.js - navigation menu behaviour (load before app.js) */
function setActiveMenu(route){
  document.querySelectorAll("nav a").forEach(function(a){
    a.removeAttribute("aria-current");
    if(a.getAttribute("href")==="#"+route)a.setAttribute("aria-current","page");
  });
}
/* Re-render the page whenever the menu changes the URL hash */
window.addEventListener("hashchange",function(){
  if(typeof render==="function"){render();window.scrollTo(0,0);}
});
