import { Grid, Rover } from ".";

describe("Rover", () => {
  const defaultGrid = new Grid(2, 2);

  it("should be initialized with 0,0 facing north", () => {
    // Given
    const rover = new Rover(defaultGrid);

    // When / Then
    expect(rover.x).toBe(0);
    expect(rover.y).toBe(0);
    expect(rover.compass).toBe("n");
  });

  it("should be in 0,1 when moving forward", () => {
    const rover = new Rover(defaultGrid);

    rover.execute("f");

    expect(rover.x).toEqual(0);
    expect(rover.y).toBe(1);
    expect(rover.compass).toBe("n");
  });

  it("should decrease y by one when going backward and facing north", () => {
    const rover = new Rover(defaultGrid, 1, 1);

    rover.execute("b");

    expect(rover.x).toBe(1);
    expect(rover.y).toBe(0);
    expect(rover.compass).toBe("n");
  });

  describe("should follow orientation command", () => {
    ["n", "e", "w", "s"].forEach((orientation) => {
      it(`should orient to ${orientation}`, () => {
        const rover = new Rover(defaultGrid);

        rover.execute(orientation);

        expect(rover.compass).toBe(orientation);
      });
    });
  });

  it("should be in starting position when moving forward and backward", () => {
    const rover = new Rover(new Grid(2, 2), 0, 1);

    rover.execute("fb");

    expect(rover.x).toEqual(0);
    expect(rover.y).toBe(1);
    expect(rover.compass).toBe("n");
  });

  it("should decrease x by one when going backward and facing east", () => {
    const rover = new Rover(defaultGrid, 1, 1);

    rover.execute("eb");

    expect(rover.x).toBe(0);
    expect(rover.y).toBe(1);
    expect(rover.compass).toBe("e");
  });

  it("should increase x by one when going forward and facing east", () => {
    const rover = new Rover(defaultGrid);

    rover.execute("ef");

    expect(rover.x).toBe(1);
    expect(rover.y).toBe(0);
    expect(rover.compass).toBe("e");
  });

  describe("Grid", () => {
    it("should move on first column when moving after last column", () => {
      const rover = new Rover(new Grid(2, 2), 1, 0, "e");

      rover.execute("f");

      expect(rover.x).toBe(0);
    });

    it("should move on last column when moving before first column", () => {
      const rover = new Rover(new Grid(2, 2), 0, 0, "e");

      rover.execute("b");

      expect(rover.x).toBe(1);
    });
    it("should move on first row when moving after last row", () => {
      const rover = new Rover(new Grid(2, 2), 0, 1, "n");

      rover.execute("f");

      expect(rover.y).toBe(0);
    });

    it("should move on last row when moving before first row", () => {
      const rover = new Rover(new Grid(2, 2), 0, 0, "n");

      rover.execute("b");

      expect(rover.y).toBe(1);
    });
  });
});
