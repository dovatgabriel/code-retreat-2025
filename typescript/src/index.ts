type Orientation = "n" | "e" | "w" | "s";

export class Rover {
  x: number = 0;
  y: number = 0;
  compass: Orientation = "n";

  constructor(x: number = 0, y: number = 0, compass: Orientation = "n") {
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
