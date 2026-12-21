export function sumar(valores: number[]): number {
  let total = 0;

  for (const valor of valores) {
    total += valor;
  }

  return total;
}

export function contar(valores: unknown[]): number {
  return valores.length;
}

export function calcularPromedio(valores: number[]): number | null {
  if (valores.length === 0) {
    return null;
  }

  return sumar(valores) / valores.length;
}

export function encontrarMaximo(valores: number[]): number | null {
  if (valores.length === 0) {
    return null;
  }

  return Math.max(...valores);
}

export function encontrarMinimo(valores: number[]): number | null {
  if (valores.length === 0) {
    return null;
  }

  return Math.min(...valores);
}

export function contarPorCategoria<T>(
  valores: T[],
  obtenerCategoria: (valor: T) => string,
): Map<string, number> {
  const conteos = new Map<string, number>();

  for (const valor of valores) {
    const categoria = obtenerCategoria(valor);
    conteos.set(categoria, (conteos.get(categoria) ?? 0) + 1);
  }

  return conteos;
}
