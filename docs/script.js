/* The page works without this file. It adds the button for light and dark. */
(function () {
  "use strict";
  var root = document.documentElement;

  function read(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (error) { /* private window: nothing is remembered */ }
  }

  /* Before the page is drawn, so that a chosen theme doesn't flash. */
  var themes = { auto: "brightness-auto", light: "white-balance-sunny", dark: "weather-night" };
  var theme = read("theme");
  function setTheme(name) {
    theme = themes[name] ? name : "auto";
    if (theme === "auto") delete root.dataset.theme;
    else root.dataset.theme = theme;
  }
  setTheme(theme);

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme");
    if (button) {
      var icon = button.querySelector("use"), icons = icon.getAttribute("href").split("#")[0];
      var draw = function () {
        icon.setAttribute("href", icons + "#" + themes[theme]);
        button.setAttribute("aria-label", "Colors: " + theme);
        button.title = "Colors: " + theme;
      };
      button.addEventListener("click", function () {
        setTheme(theme === "auto" ? "light" : theme === "light" ? "dark" : "auto");
        write("theme", theme);
        draw();
      });
      draw();
      button.hidden = false;
    }
  });
})();
