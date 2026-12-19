/* =========================================================
   Math Dost v2.0 - Application Entry Point
   Initializes tabs, localization, and all modules
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // Workspace 4-tab switcher
    const tabBar = document.getElementById("tabBar");
    const panels = document.querySelectorAll(".tab-panel");

    tabBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-tab]");
        if (!btn) return;
        const target = btn.dataset.tab;

        tabBar.querySelectorAll(".tab-btn").forEach((b) => {
            b.classList.toggle("active", b === btn);
        });
        panels.forEach((panel) => {
            const active = panel.id === `panel-${target}`;
            panel.hidden = !active;
            panel.classList.toggle("active", active);
        });
    });

    // Initialize modules in dependency order
    MathDost.i18n.init();
    MathDost.AI.init();
    MathDost.initSolver();
    MathDost.initLearn();
    MathDost.initQuiz();
});
