import { useElevator } from "./useElevator";
import { renderHook } from "@testing-library/react";
import { act } from "react";

jest.useFakeTimers();

describe("useElevator hook", () => {
  test("initializes building with elevators", () => {
    const { result } = renderHook(() => useElevator(5, 2));

    expect(result.current.building.floors).toBe(5);
    expect(result.current.building.elevators.length).toBe(2);
    result.current.building.elevators.forEach((el) => {
      expect(el.currentFloor).toBe(1);
      expect(el.targetFloors).toEqual([]);
      expect(el.moving).toBe(false);
    });
  });

  test("callElevator adds target floor to closest elevator", () => {
    const { result } = renderHook(() => useElevator(5, 2));

    act(() => {
      result.current.callElevator(3);
    });

    const targetFloors = result.current.building.elevators.map((el) => el.targetFloors);
    const totalTargets = targetFloors.reduce((sum, arr) => sum + arr.length, 0);

    expect(totalTargets).toBe(1);
    expect(result.current.building.elevators.some((el) => el.targetFloors.includes(3))).toBe(true);
  });

  test("elevator moves towards target floors over time", () => {
    const { result } = renderHook(() => useElevator(5, 1));

    act(() => {
      result.current.callElevator(3);
    });

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    const elevator = result.current.building.elevators[0];
    expect(elevator.currentFloor).toBe(2);
    expect(elevator.moving).toBe(true);

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    const elevatorFinal = result.current.building.elevators[0];
    expect(elevatorFinal.currentFloor).toBe(3);
    expect(elevatorFinal.moving).toBe(false);
    expect(elevatorFinal.targetFloors.length).toBe(0);
  });
});
