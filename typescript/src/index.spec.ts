import { Rover } from ".";

describe("Rover", () => {
  it("should be initialized with 0,0 facing north", () => {
    // Given
    const rover = new Rover();

    // When / Then
    expect(rover.x).toBe(0);
    expect(rover.y).toBe(0);
    expect(rover.compass).toBe("n");
  });

  it("should be in 0,1 when moving forward", () => {
    const rover = new Rover();

    rover.execute("f");

    expect(rover.x).toEqual(0);
    expect(rover.y).toBe(1);
    expect(rover.compass).toBe("n");
  });

  it("should decrease y by one when going backward and facing north", () => {
    const rover = new Rover();

    rover.execute("b");

    expect(rover.x).toBe(0);
    expect(rover.y).toBe(-1);
    expect(rover.compass).toBe("n");
  });

  describe("should follow orientation command", () => {
    ["n", "e", "w", "s"].forEach((orientation) => {
      it(`should orient to ${orientation}`, () => {
        const rover = new Rover();

        rover.execute(orientation);

        expect(rover.compass).toBe(orientation);
      });
    });
  });

  it("should be in starting position when moving forward and backward", () => {
    const rover = new Rover(0, 1);

    rover.execute("fb");

    expect(rover.x).toEqual(0);
    expect(rover.y).toBe(1);
    expect(rover.compass).toBe("n");
  });

  it("should decrease x by one when going backward and facing east", () => {
    const rover = new Rover();

    rover.execute("eb");

    expect(rover.x).toBe(-1);
    expect(rover.y).toBe(0);
    expect(rover.compass).toBe("e");
  });

  it("should increase x by one when going forward and facing east", () => {
    const rover = new Rover();

    rover.execute("ef");

    expect(rover.x).toBe(1);
    expect(rover.y).toBe(0);
    expect(rover.compass).toBe("e");
  });
});
