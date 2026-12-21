const records = [
  { sku: "SKU-003", warehouse: "Zaragoza", systemQuantity: 15, physicalCount: 14, unit: "unidades" },
  { sku: "SKU-001", warehouse: "Los Ángeles", systemQuantity: 10, physicalCount: 9, unit: "unidades" },
  { sku: "SKU-002", warehouse: "Zaragoza", systemQuantity: 20, physicalCount: null, unit: "unidades" },
];

function filterByWarehouse(items, warehouse) {
  if (warehouse === "Todos") return [...items];
  return items.filter((item) => item.warehouse === warehouse);
}

function linearSearch(items, sku) {
  for (const item of items) {
    if (item.sku === sku) return item;
  }
  return null;
}

function binarySearch(items, sku) {
  let left = 0;
  let right = items.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    const comparison = items[middle].sku.localeCompare(sku);

    if (comparison === 0) return middle;
    if (comparison < 0) left = middle + 1;
    else right = middle - 1;
  }

  return -1;
}

function sortBySku(items, direction) {
  return [...items].sort((first, second) => {
    const comparison = first.sku.localeCompare(second.sku);
    return direction === "ascendente" ? comparison : -comparison;
  });
}

function groupByWarehouse(items) {
  const groups = new Map();

  for (const item of items) {
    const existing = groups.get(item.warehouse) ?? [];
    groups.set(item.warehouse, [...existing, item]);
  }

  return groups;
}

function renderItem(item) {
  if (!item) return "<p class=\"text-slate-600\">No se encontró ningún registro.</p>";

  return `
    <dl class="grid grid-cols-2 gap-2 text-sm">
      <dt class="font-semibold">SKU</dt><dd>${item.sku}</dd>
      <dt class="font-semibold">Almacén</dt><dd>${item.warehouse}</dd>
      <dt class="font-semibold">Sistema</dt><dd>${item.systemQuantity ?? "Desconocido"}</dd>
      <dt class="font-semibold">Conteo físico</dt><dd>${item.physicalCount ?? "Desconocido"}</dd>
    </dl>`;
}

function execute() {
  const warehouse = document.querySelector("#warehouse").value;
  const sku = document.querySelector("#sku").value.trim();
  const direction = document.querySelector("#direction").value;

  const filtered = filterByWarehouse(records, warehouse);
  const ordered = sortBySku(filtered, direction);
  const linearlyFound = linearSearch(filtered, sku);
  const binaryIndex = binarySearch(ordered, sku);
  const groups = groupByWarehouse(filtered);

  document.querySelector("#results").innerHTML = `
    <div><h3 class="font-bold">Filtro por almacén</h3><p class="mt-1 text-sm text-slate-600">${filtered.length} registro(s)</p></div>
    <div><h3 class="font-bold">Búsqueda lineal</h3><div class="mt-2 rounded-lg bg-slate-50 p-3">${renderItem(linearlyFound)}</div></div>
    <div><h3 class="font-bold">Búsqueda binaria</h3><p class="mt-1 text-sm text-slate-600">Índice ${binaryIndex} (la lista debe estar ordenada por SKU).</p></div>
  `;

  const knownCounts = filtered
    .map((item) => item.physicalCount)
    .filter((count) => count !== null);
  const sum = knownCounts.reduce((total, count) => total + count, 0);
  const average = knownCounts.length > 0 ? sum / knownCounts.length : null;

  const groupRows = [...groups.entries()].map(([name, items]) =>
    `<li><strong>${name}:</strong> ${items.length} registro(s)</li>`
  ).join("");

  document.querySelector("#aggregates").innerHTML = `
    <ul class="space-y-2 text-sm">${groupRows}</ul>
    <div class="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-sm">
      <strong>Conteos conocidos</strong><span>${knownCounts.length}</span>
      <strong>Suma física</strong><span>${sum}</span>
      <strong>Promedio físico</strong><span>${average ?? "Desconocido"}</span>
    </div>
  `;
}

document.querySelector("#execute").addEventListener("click", execute);
execute();
