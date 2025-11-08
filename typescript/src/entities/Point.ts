import { Direction, Orientation } from "../types";

export class Point {
  readonly x: number;
  readonly y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  move = (orientation: Orientation, direction: Direction): Point => {
    const increment = direction === "f" ? 1 : -1;

    switch (orientation) {
      case "n":
        return new Point(this.x, this.y + increment);
      case "s":
        return new Point(this.x, this.y - increment);
      case "e":
        return new Point(this.x + increment, this.y);
      case "w":
        return new Point(this.x - increment, this.y);
    }
  };
}
