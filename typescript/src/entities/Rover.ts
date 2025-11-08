import { Direction, Orientation } from "../types";
import { Area } from "./Area";
import { Point } from "./Point";

export class Rover {
  position: Point;
  compass: Orientation;

  constructor(position: Point = new Point(0, 0), compass: Orientation = "n") {
    this.position = position;
    this.compass = compass;
  }

  computeCommand = (command: string): Point | undefined => {
    switch (command) {
      case "n":
      case "e":
      case "w":
      case "s":
        this.compass = command;
        return;
      case "f":
      case "b":
        return this.moveCandidate(command);
    }
  };

  move = (newPoint: Point) => (this.position = newPoint);

  private moveCandidate = (command: Direction): Point =>
    this.position.move(this.compass, command);
}
