document.querySelectorAll("nav a").forEach(link => { if (link.href === location.href.split("#")[0]) link.setAttribute("aria-current", "page"); });
document.getElementById("print")?.addEventListener("click", () => window.print());
