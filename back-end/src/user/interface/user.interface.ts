export interface IUser {
  _id: string;
  email: string;
  password: string;
  role?: 'condidate' | 'rh';
  code?: string | null;  
  verify: boolean;
  firstName?: string;
  lastName?: string;
  verificationCode?: string | null;
  jobOfferId?: string[];
  refreshToken?: string | null;
  resetToken?: string | null;
}

