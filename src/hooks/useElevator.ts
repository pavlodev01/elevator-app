import { useEffect, useState } from "react";
import type { ButtonType, ElevatorType } from "../types/elevator.ts";

export const useElevator = (floors: number, elevatorCount: number = 1) => {
  const [building, setBuilding] = useState<ButtonType>({
    id: 1,
    floors,
    elevators: Array.from({ length: elevatorCount }, (_, i) => ({
      id: i + 1,
      currentFloor: 1,
      targetFloors: [],
      moving: false,
    })),
  });

  const callElevator = (floor: number) => {
    const updated = { ...building };
    const availableElevator = getClosestElevator(updated.elevators, floor);
    availableElevator.targetFloors.push(floor);
    setBuilding({ ...updated });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setBuilding((prev) => ({
        ...prev,
        elevators: prev.elevators.map((el) => moveElevator(el)),
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return { building, callElevator };
};

function getClosestElevator(elevators: ElevatorType[], floor: number): ElevatorType {
  let closest = elevators[0];
  let minDist = Math.abs(elevators[0].currentFloor - floor);

  for (const el of elevators) {
    const dist = Math.abs(el.currentFloor - floor);
    if (dist < minDist) {
      closest = el;
      minDist = dist;
    }
  }
  return closest;
}

function moveElevator(elevator: ElevatorType): ElevatorType {
  if (elevator.targetFloors.length === 0) return elevator;

  const nextFloor = elevator.targetFloors[0];
  if (elevator.currentFloor < nextFloor) {
    return { ...elevator, currentFloor: elevator.currentFloor + 1, moving: true };
  } else if (elevator.currentFloor > nextFloor) {
    return { ...elevator, currentFloor: elevator.currentFloor - 1, moving: true };
  } else {
    const updatedTargets = elevator.targetFloors.slice(1);
    return { ...elevator, moving: false, targetFloors: updatedTargets };
  }
}
