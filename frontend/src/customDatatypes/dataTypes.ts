// export type ModalProps = {
//   open: boolean;
//   handleClose?: (params?: any) => void;
//   title?: string;
//   content?: React.ReactNode;
//   actionBtnName?: string;
//   onSubmit?: (params?: any) => void;
//   cancelBtnName?: string;
//   onCancel?: (params?: any) => void;
//   modalClassName?: string;
//   titleClassName?: string;
//   contentClassName?: string;
//   footerClassName?: string;
//   maxWidth?: "sm" | "md";
// };

// export type SelectDropdownProps = {
//   data: SelectDropdownOption[];
//   onChange: (params?: any) => void;
//   label?: string;
//   value?: any;
//   className?: string;
//   labelClassName?: string;
//   containerClassName?: string;
//   error?: boolean;
//   name?: string;
//   dropdownIcon?: React.ElementType<any>;
// };

// export type SelectDropdownOption = {
//   name: string;
//   id: string;
// };
// export type StatsCardProps = {
//   items?;
// };

export type StatsCarsValueProps = {};

export type ButtonsProps = {
  name?: string;
  onClick: (params?: any) => void;
  onEdit: (params?: any) => void;
  className?: string;
  value?: string;
  children?: string | React.ReactNode;
  btnProps?: any;
  icon?: any;
  btnContainerClassName?: string;
  loading?: boolean;
  btnClassName?: string;
};
