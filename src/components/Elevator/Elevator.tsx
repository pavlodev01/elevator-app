import { ElevatorBox, ElevatorCabin, ElevatorDoor, ElevatorLight } from "./styles";
import type { ElevatorType } from "../../types/elevator";

interface Props {
  elevator: ElevatorType;
  totalFloors: number;
}

export const Elevator = ({ elevator, totalFloors }: Props) => {
  const position = ((elevator.currentFloor - 1) / (totalFloors - 1)) * 90;

  const horizontalOffset = elevator.id === 1 ? "calc(50% - 50px)" : "calc(50% + 50px)";

  return (
    <ElevatorBox style={{ bottom: `${position}%`, left: horizontalOffset }}>
      <ElevatorCabin>
        <ElevatorLight />
        <ElevatorDoor className="left" />
        <ElevatorDoor className="right" />
        <span className="label">#{elevator.id}</span>
      </ElevatorCabin>
    </ElevatorBox>
  );
};
