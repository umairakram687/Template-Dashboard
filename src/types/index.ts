/* eslint-disable @typescript-eslint/no-explicit-any */

import { ReactNode, SetStateAction, Dispatch, ChangeEventHandler } from 'react';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
}

export interface Plane {
  _id: string;
  title: string;
  type: string;
  price: number;
}
export interface RecentPurchasePayload {
  _id: string;
  userId: User;
  planeId: Plane;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface getAllUsersTypes {
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  createdAt: string;
  totalKiss: number;
  accountType: string;
  isActive: boolean;
}

export interface AllReportTypes {
  firstName: string;
  email: string;
  reportCount: number;
  lastReport: lastReport;
}

export interface lastReport {
  createdAt: string;
  reason: string;
}

export interface UserPersonalCardType {
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  birthDate: string | number | Date | null;
  bio: string;
  about: string;
  isActive?: boolean;
}

// Generic reusable type for labeled fields
export interface LabeledField {
  label: string;
}

// User profile card type
export interface UserProfileCardType {
  ethnicity: LabeledField;
  religion: LabeledField;
  politicalAffiliation: LabeledField;
  annualIncome: LabeledField;
  bodyType: LabeledField;
  education: LabeledField;
  sexualOrientation: LabeledField;
  alcohol: LabeledField;
  smoking: LabeledField;
  cannabis: LabeledField;
  drugs: LabeledField;
  hobbies: LabeledField;
}
export interface CMSPropsTypes {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
  isLoading?: boolean;
  modelName: string | undefined;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  page: number;
  id?: string;
  label?: string;
  rowsPerPage?: number;
  setRowsPerPage: React.Dispatch<React.SetStateAction<number>>;
}
export interface cmsRequestTypes {
  modelName: string;
  label?: string;
  id?: string;
  name?: string;
}

export interface responseType {
  success: string;
  error: string;
  message: string;
}
export interface UserImgTypes {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  map(arg0: (image: any, index: any) => void): ReactNode;
  profileImage: string;
  additionalFiles: additionalFiles;
  _id: string;
}

export interface additionalFiles {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  map(arg0: (data: any, index: any) => void): ReactNode;
  url: string;
}

export interface AccountDetailsTypes {
  accountType: string;
  purchasePlan: purchasePlan;
  remainingActions?: string;
  totalKisses?: number;
}
export interface purchasePlan {
  startDate: string;
  endDate: string;
}

export interface userDrawerTypes {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  map(arg0: (item: any) => void): unknown;
  userId?: number;
  startDate: string;
  endDate: string;
  reports: reporterDetails;
}

export interface reporterDetails {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  reporterDetails: any;
  firstName: string;
  lastName: string;
  email: string;
}

export interface BlockTypes {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  userIds: string[] | undefined[];
  action: 'Add' | 'Remove';
}
export interface DeleteUserType {
  userId: string;
}

export interface LoginRequestTypes {
  email: string;
  password: string;
  remember: boolean;
}
export interface ForgetRequestTypes {
  emailOtp?: number;
  email: string;
}
export interface EmailOTPTypes {
  email: string;
  otp?: string;
}

export interface UserProfileTypes {
  userName: string;
  currentPassword: string;
  newPassword?: string;
  confirmPassword: string;
  profileImage?: File | null;
}

export interface formData {
  userName: string;
  currentPassword: string;
  newPassword?: string;
  confirmPassword: string;
  profileImage?: File | null;
}

export interface AuthStoreSliceType {
  getAuthUser: boolean;
  getUserInfo: getUserInfo;
  getRememberMe: boolean;
  getValidUser:boolean;
}

export interface getUserInfo {
  token?: string;
  data: getUserDataType;
}
export interface getUserDataType {
  id: string;
  email: string;
  profileImage: string;
  userName: string;
  createdAt?: string;
}

export interface ResponseTypes {
  message: string;
  token: string;
  data: LoginResponseData;
  success: string;
}

export interface LoginResponseData {
  id: string;
  email: string;
  profileImage: string;
  userName: string;
}
export interface ResetPasswordTypes {
  password: string;
  confirmPassword: string;
  token?: string;
}

export interface BlockResponseTypes {
  status: string;
  success: boolean;
  message: string;
}

export interface CmsModelTypes {
  modelName: string;
  page: number;
}

export interface DeleteCmsTypes {
  modelName: string;
  _id: string;
}
export interface createCmsTypes {
  modelName: string;
  label: string;
}

export interface dropDownData {
  id: string;
  modelName: string;
  label?: string;
  name?: string;
}

export interface cmsColumnType {
  id: string;
  label: string;
  name?: string;
}

export interface SliderType {
  children?: ReactNode;

  styling?: string;
  dotsValue?: boolean;
  isSlider?: boolean;
  setIsSlider?: (x: boolean) => void;
}

export interface SliderState {
  sliderImage: {
    selectedImage: number;
  };
}

export interface Hobby {
  _id: string;
  name: string;
  __v: number;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
}
export interface UserProfileCardData {
  data?: UserProfileCardType & { hobbies?: Hobby[] };
}
export interface DashboardStats {
  totalUsers: number;
  premiumUsers: number;
  freeUsers: number;
  totalEarning: number;
  totalEarningsGraphData: {
    month: string;
    earnings: number;
  }[];
}

export interface HeaderProps {
  title?: string;
  subTitle?: string;
  search?: boolean;
  icon?: boolean;
  btn?: boolean;
  selectedValue?: string[];
}

export interface DataTableProps {
  headerPadding?: any;
  columnsData: any[];
  tableRows: any[];
  loading?: boolean;
  TableBodyRow: React.FC<any>;
  page: number;
  count: number;
  setPage?: (page: number) => void;
  rowsPerPage?: number;
  setRowsPerPage?: (rows: number) => void;
  showPagination?: boolean;
  dashboardPage?: boolean;
  headerWidth?: string;
}
export interface Column {
  id: string | number;
  label: string;
}

export interface TableListHeadProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: Column[];
  headerPadding: any;
  headerWidth?: string;
}

export interface styleTableCellProps {
  children?: React.ReactNode;
}

export interface AccountDetailsCardData {
  data: {
    remainingActions?: {
      totalKisses?: number;
    };
    accountType?: string;
    purchasePlan?: {
      startDate?: string;
      endDate?: string;
    };
  };
}

export interface userProfileImgData {
  data?: UserImgTypes;
  setIsSlider: (x: boolean) => void;
}

export interface CardTypes {
  title: string;
  children: ReactNode;
  isTag?: boolean;
}

export interface UserPersonalCardData {
  data?: UserPersonalCardType;
  birthDate?: string | undefined;
}

export interface DialogProps {
  open: boolean;
  label?: string;
  title?: string;
  handleChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleClose?: () => void;
  onSubmit?: () => void;
  handleLogout?: () => void;
}

export interface BlockDialogProps {
  open: boolean;
  handleClose: () => void;
  title: string;
  userIds?: string[];
  buttonTitle?: string;
  setButtonTitle?: (x: any) => void;
}

export interface CmsDialogProps {
  open: boolean;
  handleClose: () => void;
  userId: string;
  modelName: string;
}

export interface DrawerProps {
  userId?: string;
  title: string;
  isDrawerOpen?: boolean;
  setIsDrawerOpen?: Dispatch<SetStateAction<boolean>>;
}

export interface EditDialogProps {
  open: boolean;
  label?: string;
  handleClose?: () => void;
  data: dropDownData;
}

export interface userType {
  title: string;
  description: string | number;
  bg?: boolean;
  row?: boolean;
}

export interface TableProps {
  count: number;
  page: number;
  rowsPerPage: number;
  rowsPerPageOptions: number[];
  onPageChange: (event: React.ChangeEvent<unknown>, value: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface InputType {
  label?: string;
  value?: string;
  name?: string;
  error: boolean;
  helperText?: string;
  Placeholder?: string;
  onBlur?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  handleChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
}
