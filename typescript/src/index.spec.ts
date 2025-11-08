import { Area } from "./entities/Area";
import { Planet } from "./entities/Planet";
import { Point } from "./entities/Point";
import { Rover } from "./entities/Rover";

describe("Planet", () => {
  const defaultArea = new Area(2, 2);
  let rover = new Rover();

  beforeEach(() => {
    rover = new Rover();
  });

  it("should be initialized with 0,0 facing north", () => {
    // Given
    const planet = new Planet(defaultArea, rover);

    // When / Then
    expect(planet.rover.position.x).toBe(0);
    expect(planet.rover.position.y).toBe(0);
    expect(planet.rover.compass).toBe("n");
  });

  it("should be in 0,1 when moving forward", () => {
    const planet = new Planet(defaultArea, rover);

    planet.execute("f");

    expect(planet.rover.position.x).toEqual(0);
    expect(planet.rover.position.y).toBe(1);
    expect(planet.rover.compass).toBe("n");
  });

  it("should decrease y by one when going backward and facing north", () => {
    const planet = new Planet(defaultArea, new Rover(new Point(1, 1)));

    planet.execute("b");

    expect(planet.rover.position.x).toBe(1);
    expect(planet.rover.position.y).toBe(0);
    expect(planet.rover.compass).toBe("n");
  });

  describe("should follow orientation command", () => {
    ["n", "e", "w", "s"].forEach((orientation) => {
      it(`should orient to ${orientation}`, () => {
        const planet = new Planet(defaultArea, rover);

        planet.execute(orientation);

        expect(planet.rover.compass).toBe(orientation);
      });
    });
  });

  it("should be in starting position when moving forward and backward", () => {
    const planet = new Planet(new Area(2, 2), new Rover(new Point(0, 1)));

    planet.execute("fb");

    expect(planet.rover.position.x).toEqual(0);
    expect(planet.rover.position.y).toBe(1);
    expect(planet.rover.compass).toBe("n");
  });

  it("should decrease x by one when going backward and facing east", () => {
    const planet = new Planet(defaultArea, new Rover(new Point(1, 1)));

    planet.execute("eb");

    expect(planet.rover.position.x).toBe(0);
    expect(planet.rover.position.y).toBe(1);
    expect(planet.rover.compass).toBe("e");
  });

  it("should increase x by one when going forward and facing east", () => {
    const planet = new Planet(defaultArea, rover);

    planet.execute("ef");

    expect(planet.rover.position.x).toBe(1);
    expect(planet.rover.position.y).toBe(0);
    expect(planet.rover.compass).toBe("e");
  });

  describe("Area", () => {
    it("should move on first column when moving after last column", () => {
      const planet = new Planet(
        new Area(2, 2),
        new Rover(new Point(1, 0), "e"),
      );

      planet.execute("f");

      expect(planet.rover.position.x).toBe(0);
    });

    it("should move on last column when moving before first column", () => {
      const planet = new Planet(
        new Area(2, 2),
        new Rover(new Point(0, 0), "e"),
      );

      planet.execute("b");

      expect(planet.rover.position.x).toBe(1);
    });

    it("should move on first row when moving after last row", () => {
      const planet = new Planet(
        new Area(2, 2),
        new Rover(new Point(0, 1), "n"),
      );

      planet.execute("f");

      expect(planet.rover.position.y).toBe(0);
    });

    it("should move on last row when moving before first row", () => {
      const planet = new Planet(
        new Area(2, 2),
        new Rover(new Point(0, 0), "n"),
      );

      planet.execute("b");

      expect(planet.rover.position.y).toBe(1);
    });
  });

  describe("Obstacles", () => {
    it("should stop when hitting an obstacle", () => {
      const obstacle = new Point(2, 2);
      const grid = new Area(3, 3, [obstacle]);
      const planet = new Planet(grid, rover);

      expect(() => planet.execute("febnfwf")).toThrow(
        new Error("An obstacle has been detected"),
      );

      expect(planet.rover.position.x).toBe(2);
      expect(planet.rover.position.y).toBe(1);
      expect(planet.rover.compass).toBe("n");
    });
  });
});
