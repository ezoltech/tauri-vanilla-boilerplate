const { invoke } = window.__TAURI__.core;

async function greet() {
  const response = await invoke("greet", { name: "Vanilla User" });
  document.getElementById("rust-response").innerText = response;
}

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("greet-btn").addEventListener("click", greet);
});
