export interface RegisterCompanyInputDto {
  arabicName: string;
  englishName: string;
  email: string;
  phoneNumber?: string;
  websiteUrl?: string;
  logoPath?: string;
}

export interface LoginInputDto {
  email: string;
  password: string;
}

export interface CheckOTPinputDto {
  email: string;
  otp: string;
}

export interface SetPasswordInputDto {
  companyId: string;
  password: string;
}

export interface GeneralResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}

export interface Company {
  id: string;
  arabicName: string;
  englishName: string;
  email: string;
  phoneNumber?: string;
  websiteUrl?: string;
  logoPath?: string;
}





