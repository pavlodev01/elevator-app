import { Elevator } from "../Elevator/Elevator";
import type { ButtonType } from "../../types/elevator";
import { FloorButton } from "../FloorButton";
import { ButtonsWrapper, ButtonWrapper } from "./styles";

interface Props {
  building: ButtonType;
  onCall: (floor: number) => void;
}

export const Buttons = ({ building, onCall }: Props) => {
  const floors = Array.from({ length: building.floors }, (_, i) => building.floors - i);

  return (
    <ButtonsWrapper>
      {floors.map((floor) => (
        <ButtonWrapper key={floor}>
          <FloorButton floor={floor} onCall={() => onCall(floor)} />
          {building.elevators.map((el) => (
            <Elevator key={el.id} elevator={el} totalFloors={building.floors} />
          ))}
        </ButtonWrapper>
      ))}
    </ButtonsWrapper>
  );
};
