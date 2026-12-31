function goBack(): void {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "/";
  }
}

document.addEventListener("astro:page-load", () => {
  const button = document.getElementById(
    "backButton",
  ) as HTMLButtonElement | null;
  button?.addEventListener("click", goBack);
});
