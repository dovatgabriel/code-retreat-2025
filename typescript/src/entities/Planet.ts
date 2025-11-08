import { Area } from "./Area";
import { Rover } from "./Rover";

export class Planet {
  area: Area;
  rover: Rover;

  constructor(area: Area, rover: Rover) {
    this.area = area;
    this.rover = rover;
  }

  execute = (commands: string) => {
    for (const command of commands) {
      this.executeCommand(command);
    }

    return true;
  };

  executeCommand = (command: string) => {
    const nextPositionCandidate = this.rover.computeCommand(command);

    if (nextPositionCandidate) {
      const nextPosition = this.area.compute(nextPositionCandidate);
      this.rover.move(nextPosition);
    }
  };
}
