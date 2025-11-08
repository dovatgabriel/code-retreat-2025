export class Point {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

export class Grid {
  width: number;
  height: number;

  obstacles: Point[];

  constructor(width: number, height: number, obstacles: Point[] = []) {
    this.width = width;
    this.height = height;
    this.obstacles = obstacles;
  }
}

type Orientation = "n" | "e" | "w" | "s";

export class Rover {
  position: Point;
  compass: Orientation = "n";
  grid: Grid;

  constructor(
    grid: Grid,
    position: Point = new Point(0, 0),
    compass: Orientation = "n",
  ) {
    this.grid = grid;
    this.position = position;
    this.compass = compass;
  }

  public execute = (commands: string) => {
    for (const command of commands) {
      if (!this.handleCommand(command)) {
        return false;
      }
    }

    return true;
  };

  private move = (command: "f" | "b"): boolean => {
    const increment = command === "f" ? 1 : -1;
    const origin = { ...this.position };

    switch (this.compass) {
      case "n":
        this.position.y += increment;
        break;
      case "s":
        this.position.y -= increment;
        break;
      case "e":
        this.position.x += increment;
        break;
      case "w":
        this.position.x -= increment;
        break;
    }

    this.handleEdges();

    if (this.isOccupied(this.position)) {
      this.position = origin;
      return false;
    }

    return true;
  };

  private isOccupied = (position: Point): boolean =>
    this.grid.obstacles.some(
      (obstacle) => position.x === obstacle.x && position.y === obstacle.y,
    );

  private handleEdges = () => {
    this.position.x = (this.position.x + this.grid.width) % this.grid.width;
    this.position.y = (this.position.y + this.grid.height) % this.grid.height;
  };

  private handleCommand = (command: string) => {
    switch (command) {
      case "n":
      case "e":
      case "w":
      case "s":
        this.compass = command;
        break;
      case "f":
      case "b":
        return this.move(command);
    }

    return true;
  };
}
