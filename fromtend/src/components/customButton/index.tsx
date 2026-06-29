import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import type { ButtonsProps } from "../../customDatatypes/dataTypes";

export default function CustomButton({
  value,
  name,
  btnClassName,
  onClick,
  btnContainerClassName,
  children,
  btnProps,
  loading,
}: ButtonsProps) {
  return (
    <Stack
      className={`${btnContainerClassName} btn-container`}
      spacing={2}
      direction="row"
    >
      <Button
        className={`${btnClassName}  btn-container`}
        variant="contained"
        value={value}
        onClick={onClick}
      >
        {name}
      </Button>
    </Stack>
  );
}
