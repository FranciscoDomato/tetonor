export interface NumberPair {
  pair: [number, number],
  discarded: boolean,
}

export interface BottomNumber {
  value: number | null,
  used: boolean,
  fixed: boolean,
}
