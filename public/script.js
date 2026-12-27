/* The page works without this file. It adds the button for light and dark, and today's number of stars. */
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
      var draw = function () {
        button.querySelector("use").setAttribute("href", "images/icons.svg#" + themes[theme]);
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

    /* The numbers in the page are from the day it was written. GitHub gives the current
       ones for all projects in one request, and a browser asks once a day. */
    var links = Array.from(document.querySelectorAll("[data-repo]"));
    if (!links.length) return;
    function show(stars) {
      links.forEach(function (link) {
        var number = link.querySelector("b");
        var current = stars[link.dataset.repo.toLowerCase()];
        if (typeof current === "number") number.textContent = current.toLocaleString("en");
        link.hidden = number.textContent === "0";
      });
    }
    var saved = null;
    try { saved = JSON.parse(read("stars")); } catch (error) { /* ask again */ }
    if (saved && saved.stars && Date.now() - saved.time < 864e5) return show(saved.stars);
    fetch("https://api.github.com/search/repositories?per_page=100&q=" + links.map(function (link) {
      return "repo:" + link.dataset.repo;
    }).join("+")).then(function (answer) {
      if (!answer.ok) throw new Error(answer.status);
      return answer.json();
    }).then(function (found) {
      var stars = {};
      found.items.forEach(function (project) { stars[project.full_name.toLowerCase()] = project.stargazers_count; });
      write("stars", JSON.stringify({ time: Date.now(), stars: stars }));
      show(stars);
    }).catch(function () { /* the numbers in the page stay */ });
  });
})();
