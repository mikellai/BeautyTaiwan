export function swap(board: number[], a: number, b: number) {
  const result = board.slice();
  [result[a], result[b]] = [result[b], result[a]];
  return result;
}

// A single cycle leaves every piece out of place.
export function puzzle(size: number) {
  const pieces = Array.from({ length: size }, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * i);
    [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
  }
  return pieces;
}

export const width = 5;
export function adjacent(a: number, b: number) {
  return (
    Math.abs((a % width) - (b % width)) +
      Math.abs(Math.floor(a / width) - Math.floor(b / width)) ===
    1
  );
}

export function matches(board: number[]) {
  const found = new Set<number>();
  for (let i = 0; i < board.length; i++) {
    for (const step of [1, width]) {
      if (step === 1 && i % width > width - 3) continue;
      if (board[i] === board[i + step] && board[i] === board[i + 2 * step]) {
        found.add(i);
        found.add(i + step);
        found.add(i + 2 * step);
      }
    }
  }
  return found;
}

export function suggestion(board: number[]) {
  for (let a = 0; a < board.length; a++) {
    for (const b of [a + 1, a + width]) {
      if (b < board.length && adjacent(a, b) && matches(swap(board, a, b)).size)
        return [a, b];
    }
  }
  return [];
}

export function fresh(colors: number) {
  for (;;) {
    const board: number[] = [];
    for (let i = 0; i < width * width; i++) {
      const allowed = Array.from({ length: colors }, (_, n) => n).filter(
        (n) =>
          !(i % width >= 2 && board[i - 1] === n && board[i - 2] === n) &&
          !(board[i - width] === n && board[i - 2 * width] === n),
      );
      board.push(allowed[Math.floor(Math.random() * allowed.length)]);
    }
    if (suggestion(board).length) return board;
  }
}

export function refill(board: number[], removed: Set<number>, colors: number) {
  const next = board.slice();
  for (let col = 0; col < width; col++) {
    let dest = board.length - width + col;
    for (let i = dest; i >= 0; i -= width) {
      if (!removed.has(i)) {
        next[dest] = board[i];
        dest -= width;
      }
    }
    for (; dest >= 0; dest -= width)
      next[dest] = Math.floor(Math.random() * colors);
  }
  return next;
}

export function points(x: number, y: number, radius: number) {
  const distance = Math.hypot(x, y) / radius;
  return distance <= 0.28 ? 3 : distance <= 0.62 ? 2 : distance <= 1 ? 1 : 0;
}
export function power(row: number) {
  return [80, 50, 20][row];
}
