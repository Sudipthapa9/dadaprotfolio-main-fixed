const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#site-nav");
const compactLayout = matchMedia("(max-width: 43rem)");

function setMenu(open) {
  menuButton.hidden = !compactLayout.matches;
  menuButton.setAttribute("aria-expanded", String(open));
  menu.hidden = compactLayout.matches && !open;
}

function resetMenu() {
  const restoreFocus = compactLayout.matches && menu.contains(document.activeElement);
  setMenu(false);
  if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

menuButton.closest("nav").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

compactLayout.addEventListener("change", resetMenu);
resetMenu();

const form = document.querySelector("#message-form");

if (form) {
  const draft = document.querySelector("#draft-link");
  const email = document.querySelector("#contact-email").getAttribute("href");

  form.addEventListener("input", (event) => {
    event.target.setCustomValidity("");
    draft.hidden = true;
    draft.removeAttribute("href");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const subject = fields.get("subject").trim();
    const message = fields.get("message").trim();
    const emptyField = [...fields].find(([, value]) => !value.trim());
    if (emptyField) {
      const input = form.elements.namedItem(emptyField[0]);
      input.setCustomValidity("Please enter a value.");
      input.reportValidity();
      return;
    }

    const body = `${message.replace(/\n/g, "\r\n")}\r\n\r\nFrom: ${name}`;
    draft.href = `${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    draft.hidden = false;
    draft.focus();
  });

  form.hidden = false;
}
