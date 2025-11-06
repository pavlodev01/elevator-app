export interface ElevatorType {
  id: number;
  currentFloor: number;
  targetFloors: number[];
  moving: boolean;
}

export interface ButtonType {
  id: number;
  floors: number;
  elevators: ElevatorType[];
}
