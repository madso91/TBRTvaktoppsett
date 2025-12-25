const names = [
  "4 – Haarberg, Øystein",
  "41 – Tuff, Stein Henrik",
  "405 – Madsø, Kenneth"
];

const pool = document.getElementById("pool");

names.forEach(name => {
  const el = document.createElement("div");
  el.className = "name";
  el.textContent = name;
  el.draggable = true;

  el.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", name);
  });

  pool.appendChild(el);
});

document.querySelectorAll(".role").forEach(role => {
  role.addEventListener("dragover", e => e.preventDefault());

  role.addEventListener("drop", e => {
    e.preventDefault();
    const name = e.dataTransfer.getData("text/plain");
    const div = document.createElement("div");
    div.className = "name";
    div.textContent = name;
    role.appendChild(div);
  });
});

function generatePDF() {
  window.print();
}
