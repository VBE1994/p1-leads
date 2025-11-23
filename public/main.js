async function checkHealth() {
  const res = await fetch("/api/health");
  const data = await res.json();
  document.getElementById("output").innerText = JSON.stringify(data, null, 2);
}
