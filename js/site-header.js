const menuButton = document.querySelector(".site-header__menu-button");
const navigation = document.querySelector("#site-header-navigation");

if (menuButton && navigation) {
  const setExpanded = (isExpanded) => {
    menuButton.setAttribute("aria-expanded", String(isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Close navigation" : "Open navigation");
    menuButton.querySelector(".site-header__visually-hidden").textContent = isExpanded
      ? "Close navigation"
      : "Open navigation";
    navigation.classList.toggle("is-open", isExpanded);
  };

  menuButton.addEventListener("click", () => {
    setExpanded(menuButton.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setExpanded(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setExpanded(false);
      menuButton.focus();
    }
  });
}