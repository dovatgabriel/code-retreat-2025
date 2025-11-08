import { Point } from "./Point";

export class Area {
  width: number;
  height: number;

  obstacles: Point[];

  constructor(width: number, height: number, obstacles: Point[] = []) {
    this.width = width;
    this.height = height;
    this.obstacles = obstacles;
  }

  compute = (point: Point): Point => {
    const nextPoint = this.handleEdges(point);

    if (this.isOccupied(nextPoint)) {
      throw new Error("An obstacle has been detected");
    }

    return nextPoint;
  };

  private isOccupied = (position: Point): boolean =>
    this.obstacles.some(
      (obstacle) => position.x === obstacle.x && position.y === obstacle.y,
    );

  private handleEdges = (point: Point): Point =>
    new Point(
      (point.x + this.width) % this.width,
      (point.y + this.height) % this.height,
    );
}
