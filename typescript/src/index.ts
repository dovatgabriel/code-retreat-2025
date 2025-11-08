export class Grid {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }
}

type Orientation = "n" | "e" | "w" | "s";

export class Rover {
  x: number = 0;
  y: number = 0;
  compass: Orientation = "n";
  grid: Grid;

  constructor(
    grid: Grid,
    x: number = 0,
    y: number = 0,
    compass: Orientation = "n",
  ) {
    this.grid = grid;
    this.x = x;
    this.y = y;
    this.compass = compass;
  }

  public execute = (commands: string) => {
    for (const command of commands) {
      this.handleCommand(command);
    }
  };

  private move = (command: "f" | "b") => {
    const increment = command === "f" ? 1 : -1;

    switch (this.compass) {
      case "n":
        this.y += increment;
        break;
      case "s":
        this.y -= increment;
        break;
      case "e":
        this.x += increment;
        break;
      case "w":
        this.x -= increment;
        break;
    }

    this.handleEdges();
  };

  private handleEdges = () => {
    this.x = (this.x + this.grid.width) % this.grid.width;
    this.y = (this.y + this.grid.height) % this.grid.height;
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
        this.move(command);
        break;
    }
  };
}
