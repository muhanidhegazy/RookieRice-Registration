import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  RegisterCompanyInputDto, 
  LoginInputDto, 
  CheckOTPinputDto, 
  SetPasswordInputDto, 
  GeneralResponse,
  Company 
} from '../models/company.models';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  registerCompany(companyData: RegisterCompanyInputDto): Observable<GeneralResponse<string>> {
    return this.http.post<GeneralResponse<string>>(`${this.apiUrl}/Campany/Register`, companyData);
  }

  validateOTP(otpData: CheckOTPinputDto): Observable<GeneralResponse<string>> {
    return this.http.post<GeneralResponse<string>>(`${this.apiUrl}/Campany/ValidateOTP`, otpData);
  }

  setPassword(passwordData: SetPasswordInputDto): Observable<GeneralResponse<string>> {
    return this.http.post<GeneralResponse<string>>(`${this.apiUrl}/Campany/SetPassword`, passwordData);
  }

  login(loginData: LoginInputDto): Observable<GeneralResponse<string>> {
    return this.http.post<GeneralResponse<string>>(`${this.apiUrl}/Campany/Login`, loginData);
  }

  uploadLogo(file: File): Observable<GeneralResponse<string>> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<GeneralResponse<string>>(`${this.apiUrl}/Campany/UploadLogo`, formData);
  }
}





