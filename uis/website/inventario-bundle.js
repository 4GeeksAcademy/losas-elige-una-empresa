"use strict";
(() => {
  // utils/collections.ts
  function filtrarPorAlmacen(registros, almacen) {
    return registros.filter((registro) => registro.warehouse === almacen);
  }
  function filtrarPorSku(registros, sku) {
    return registros.filter((registro) => registro.sku === sku);
  }
  function ordenarPorSku(registros, direccion) {
    return [...registros].sort((primero, segundo) => {
      const resultado = primero.sku.localeCompare(segundo.sku);
      return direccion === "ascendente" ? resultado : -resultado;
    });
  }
  function agruparPorAlmacen(registros) {
    const grupos = /* @__PURE__ */ new Map();
    for (const registro of registros) {
      const existentes = grupos.get(registro.warehouse) ?? [];
      grupos.set(registro.warehouse, [...existentes, registro]);
    }
    return grupos;
  }

  // utils/search.ts
  function buscarPorSku(registros, sku) {
    for (const registro of registros) {
      if (registro.sku === sku) {
        return registro;
      }
    }
    return null;
  }
  function buscarSkuBinario(registros, sku) {
    let izquierda = 0;
    let derecha = registros.length - 1;
    while (izquierda <= derecha) {
      const mitad = Math.floor((izquierda + derecha) / 2);
      const resultado = registros[mitad].sku.localeCompare(sku);
      if (resultado === 0) {
        return mitad;
      }
      if (resultado < 0) {
        izquierda = mitad + 1;
      } else {
        derecha = mitad - 1;
      }
    }
    return -1;
  }

  // utils/transformations.ts
  function filtrarValoresFinitos(valores) {
    return valores.filter((valor) => Number.isFinite(valor));
  }
  function sumar(valores) {
    let total = 0;
    for (const valor of filtrarValoresFinitos(valores)) {
      total += valor;
    }
    return total;
  }
  function contar(valores) {
    return valores.length;
  }
  function calcularPromedio(valores) {
    const valoresFinitos = filtrarValoresFinitos(valores);
    if (valoresFinitos.length === 0) {
      return null;
    }
    return sumar(valoresFinitos) / valoresFinitos.length;
  }
  function encontrarMaximo(valores) {
    const valoresFinitos = filtrarValoresFinitos(valores);
    if (valoresFinitos.length === 0) {
      return null;
    }
    return Math.max(...valoresFinitos);
  }
  function encontrarMinimo(valores) {
    const valoresFinitos = filtrarValoresFinitos(valores);
    if (valoresFinitos.length === 0) {
      return null;
    }
    return Math.min(...valoresFinitos);
  }
  function contarPorCategoria(valores, obtenerCategoria) {
    const conteos = /* @__PURE__ */ new Map();
    for (const valor of valores) {
      const categoria = obtenerCategoria(valor);
      conteos.set(categoria, (conteos.get(categoria) ?? 0) + 1);
    }
    return conteos;
  }

  // utils/validations.ts
  function esFechaIso(fecha) {
    const formatoCompleto = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:?\d{2})?)?$/;
    if (!formatoCompleto.test(fecha) || Number.isNaN(Date.parse(fecha))) {
      return false;
    }
    const [year, month, day] = fecha.slice(0, 10).split("-").map(Number);
    const fechaCalendario = new Date(Date.UTC(year, month - 1, day));
    return fechaCalendario.getUTCFullYear() === year && fechaCalendario.getUTCMonth() === month - 1 && fechaCalendario.getUTCDate() === day;
  }
  function validarInventario(registro) {
    const errors = [];
    if (registro.sku.trim().length === 0) {
      errors.push("El SKU no puede estar vac\xEDo.");
    }
    if (registro.warehouse !== "Los \xC1ngeles" && registro.warehouse !== "Zaragoza") {
      errors.push("El almac\xE9n no es v\xE1lido.");
    }
    if (registro.systemQuantity !== null && !Number.isFinite(registro.systemQuantity)) {
      errors.push("La cantidad registrada debe ser un n\xFAmero finito o desconocida.");
    }
    if (registro.physicalCount !== null && !Number.isFinite(registro.physicalCount)) {
      errors.push("El conteo f\xEDsico debe ser un n\xFAmero finito o desconocido.");
    }
    if (registro.systemRecordedAt !== null && !esFechaIso(registro.systemRecordedAt)) {
      errors.push("La fecha registrada no tiene un formato v\xE1lido.");
    }
    if (registro.physicalCountedAt !== null && !esFechaIso(registro.physicalCountedAt)) {
      errors.push("La fecha del conteo f\xEDsico no tiene un formato v\xE1lido.");
    }
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // browser-demo.ts
  var trackFlowDemo = {
    agruparPorAlmacen,
    buscarPorSku,
    buscarSkuBinario,
    calcularPromedio,
    contar,
    contarPorCategoria,
    encontrarMaximo,
    encontrarMinimo,
    esFechaIso,
    filtrarPorAlmacen,
    filtrarPorSku,
    ordenarPorSku,
    sumar,
    validarInventario
  };
  globalThis.TrackFlowDemo = trackFlowDemo;
})();
