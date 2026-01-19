
export enum Step {
  TRACKING = 'TRACKING',
  LOGIN = 'LOGIN',
  OTP_ONE = 'OTP_ONE',
  OTP_TWO = 'OTP_TWO'
}

export interface UserData {
  email?: string;
  password?: string;
  otp1?: string;
  otp2?: string;
}
