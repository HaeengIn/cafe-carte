const button = document.getElementById("backButton") as HTMLButtonElement;

function goBack(): void {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "/";
  }
}

button.addEventListener("click", goBack);
