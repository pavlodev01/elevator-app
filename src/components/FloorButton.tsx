import { useTranslation } from "react-i18next";

interface Props {
  floor: number;
  onCall: () => void;
}

export const FloorButton = ({ floor, onCall }: Props) => {
  const { t } = useTranslation();

  return (
    <button onClick={onCall} style={{ margin: 2, padding: "5px 10px", borderRadius: 4 }}>
      {t("floor")} {floor}
    </button>
  );
};
