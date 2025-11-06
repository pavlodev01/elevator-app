import styled, { keyframes } from "styled-components";

const lightPulse = keyframes`
    0% { opacity: 0.8; }
    50% { opacity: 1; }
    100% { opacity: 0.8; }
`;

export const ElevatorBox = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  transition: bottom 1s ease-in-out;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ElevatorCabin = styled.div`
  position: relative;
  width: 70px;
  height: 80px;
  background: linear-gradient(145deg, #444, #222);
  border: 2px solid #777;
  border-radius: 8px;
  box-shadow:
    inset 0 0 10px #000,
    0 4px 15px rgba(0, 0, 0, 0.5);
  overflow: hidden;

  .label {
    position: absolute;
    bottom: 2px;
    right: 4px;
    font-size: 10px;
    color: #bbb;
    font-family: monospace;
  }
`;

export const ElevatorDoor = styled.div`
  position: absolute;
  top: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(to bottom, #666, #222);
  border-right: 1px solid #888;
  transition: transform 0.6s ease-in-out;

  &.left {
    left: 0;
    border-right: 1px solid #555;
    transform: translateX(0);
  }

  &.right {
    right: 0;
    border-left: 1px solid #555;
    transform: translateX(0);
  }

  /* Імітація відкривання */
  ${ElevatorCabin}:hover &.left {
    transform: translateX(-100%);
  }
  ${ElevatorCabin}:hover &.right {
    transform: translateX(100%);
  }
`;

export const ElevatorLight = styled.div`
  position: absolute;
  top: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffeb3b, #bfa800);
  animation: ${lightPulse} 2s infinite;
  box-shadow: 0 0 8px #ffeb3b;
`;
