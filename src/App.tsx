import { LanguageSwitcher } from "./components/Language/LanguageSwitcher";
import { useElevator } from "./hooks/useElevator";
import { Buttons } from "./components/Building/Building";

export default function App() {
  const { building, callElevator } = useElevator(10, 2);

  return (
    <>
      <LanguageSwitcher />
      <Buttons building={building} onCall={callElevator} />
    </>
  );
}
