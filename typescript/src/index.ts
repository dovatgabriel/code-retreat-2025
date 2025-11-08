type Orientation = "n" | "s" | "e" | "w";

class Point {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

class Grid {
  width: number;
  height: number;

  obstacles: Point[];

  constructor(width: number, height: number, obstacles: Point[] = []) {
    this.width = width;
    this.height = height;
    this.obstacles = obstacles;
  }
}

class Rover {
  position: Point;
  compass: Orientation;

  grid: Grid;

  constructor(position: Point, compass: Orientation, grid: Grid) {
    this.position = position;
    this.compass = compass;
    this.grid = grid;
  }

  move = (commands: string): boolean => {
    for (const command of commands) {
      switch (command) {
        case "f":
        case "b":
          const increment = command === "f" ? 1 : -1;
          const origin = new Point(this.position.x, this.position.y);

          switch (this.compass) {
            case "n":
              this.position.y += increment;
              break;
            case "e":
              this.position.x += increment;
              break;
            case "s":
              this.position.y -= increment;
              break;
            case "w":
              this.position.x -= increment;
              break;
          }

          this.position.x =
            (this.position.x + this.grid.width) % this.grid.width;
          this.position.y =
            (this.position.y + this.grid.height) % this.grid.height;

          if (
            this.grid.obstacles.some(
              (point) =>
                point.x === this.position.x && point.y === this.position.y,
            )
          ) {
            this.position = origin;
            return false;
          }

          break;
        case "n":
        case "s":
        case "e":
        case "w":
          this.compass = command;
          break;
      }
    }

    return true;
  };

  log = (success: boolean) =>
    `pos=${JSON.stringify(this.position)}, compass=${this.compass}, success=${success}`;
}

// TESTS

const point = new Point(0, 0);
const grid = new Grid(2, 2);
let rover = new Rover(point, "n", grid);

const move = (command: string, expected: string) => {
  const result = rover.move(command);
  console.log(rover.log(result), `, expected : ${expected}`);

  // for (let x = 0; x < rover.grid.width; x++) {
  // }
};

const expected = (
  x: number,
  y: number,
  compass: Orientation,
  success: boolean = true,
) => `pos=${x},${y} compass=${compass} success=${success}`;

// move("f", expected(0, 1, "n"));
// move("b", expected(0, 0, "n"));
// move("e", expected(0, 0, "e"));
// move("ef", expected(1, 0, "e"));
// move("sf", expected(1, 1, "s"));
// move("wb", expected(0, 1, "w"));

// rover = new Rover(new Point(0, 0), "n", new Grid(3, 3));

// move("nfeffsff", expected(2, 2, "s"));

rover = new Rover(new Point(0, 0), "n", new Grid(3, 3, [new Point(2, 2)]));

move("nfwfnfwf", expected(2, 1, "w", false));
