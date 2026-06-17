/* ============================================
   theme.js — CampusConnect Global Theme
   Apply on every page: <script src="js/theme.js"></script>
   ============================================ */

(function () {
  const saved = localStorage.getItem("cc_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
})();
