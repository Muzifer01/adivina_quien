let grid;
let tableData = [
  ["Agrega un elemento personalizado", "example.xyz.webp"]
];

window.onload = function() {
  renderGrid();
};

function renderGrid() {
  const wrapper = document.getElementById("div_grids");
  wrapper.innerHTML = "";

  grid = new gridjs.Grid({
    columns: [
      {
        name: "Alt",
        formatter: (cell, row) => {
          return gridjs.html(
            `<input value="${cell}" 
             oninput="updateCell(${row.rowIndex}, 0, this.value)" />`
          );
        }
      },
      {
        name: "URL",
        formatter: (cell, row) => {
          return gridjs.html(
            `<input value="${cell}" 
             oninput="updateCell(${row.rowIndex}, 1, this.value)" />`
          );
        }
      },
      {
        name: "Acciones",
        formatter: (_, row) => {
          return gridjs.html(
            `<button onclick="deleteRow(${row.rowIndex})">❌</button>`
          );
        }
      }
    ],
    data: tableData
  }).render(wrapper);
}

function updateCell(rowIndex, colIndex, value) {
  tableData[rowIndex][colIndex] = value;
}

function deleteRow(rowIndex) {
  tableData.splice(rowIndex, 1);
  renderGrid();
}

function addRow() {
  tableData.push(["Nuevo Alt", "nueva_url.webp"]);
  renderGrid();
}

function newGrid() {
  tableData = [];
  renderGrid();
}

function exportToJSON() {
  const jsonData = tableData.map(row => ({
    alt: row[0],
    url: row[1]
  }));

  const blob = new Blob([JSON.stringify(jsonData, null, 2)], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "grid_data.json";
  a.click();
  URL.revokeObjectURL(url);
}