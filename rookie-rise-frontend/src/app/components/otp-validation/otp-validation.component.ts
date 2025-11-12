import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CompanyService } from '../../services/company.service';
import { CheckOTPinputDto } from '../../models/company.models';

@Component({
  selector: 'app-otp-validation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="otp-container">
      <div class="otp-card">
        <div class="header">
          <h1>التحقق من رمز OTP</h1>
          <p>تم إرسال رمز التحقق إلى بريدك الإلكتروني</p>
        </div>

        <div class="email-info">
          <span class="email-label">البريد الإلكتروني:</span>
          <span class="email-value">{{ companyEmail }}</span>
        </div>

        <!-- OTP Tooltip -->
        <div class="otp-tooltip" *ngIf="showOtpTooltip">
          <div class="tooltip-content">
            <span class="tooltip-title">رمز OTP المرسل:</span>
            <span class="otp-code">{{ sentOtp }}</span>
            <button class="copy-btn" (click)="copyOtp()">نسخ</button>
          </div>
          <button class="close-tooltip" (click)="hideOtpTooltip()">×</button>
        </div>

        <form [formGroup]="otpForm" (ngSubmit)="onSubmit()" class="otp-form">
          <div class="form-group">
            <label for="otp">رمز التحقق (OTP) *</label>
            <div class="otp-inputs">
              <input 
                type="text" 
                maxlength="1"
                class="otp-input"
                formControlName="otp1"
                (input)="onOtpInput($event, 1)"
                (keydown)="onOtpKeydown($event, 1)"
                placeholder="0"
              >
              <input 
                type="text" 
                maxlength="1"
                class="otp-input"
                formControlName="otp2"
                (input)="onOtpInput($event, 2)"
                (keydown)="onOtpKeydown($event, 2)"
                placeholder="0"
              >
              <input 
                type="text" 
                maxlength="1"
                class="otp-input"
                formControlName="otp3"
                (input)="onOtpInput($event, 3)"
                (keydown)="onOtpKeydown($event, 3)"
                placeholder="0"
              >
              <input 
                type="text" 
                maxlength="1"
                class="otp-input"
                formControlName="otp4"
                (input)="onOtpInput($event, 4)"
                (keydown)="onOtpKeydown($event, 4)"
                placeholder="0"
              >
              <input 
                type="text" 
                maxlength="1"
                class="otp-input"
                formControlName="otp5"
                (input)="onOtpInput($event, 5)"
                (keydown)="onOtpKeydown($event, 5)"
                placeholder="0"
              >
              <input 
                type="text" 
                maxlength="1"
                class="otp-input"
                formControlName="otp6"
                (input)="onOtpInput($event, 6)"
                (keydown)="onOtpKeydown($event, 6)"
                placeholder="0"
              >
            </div>
            <div class="error-message" *ngIf="otpForm.get('otp')?.invalid && otpForm.get('otp')?.touched">
              رمز التحقق مطلوب
            </div>
          </div>

          <button 
            type="submit" 
            class="submit-btn"
            [disabled]="otpForm.invalid || isSubmitting"
          >
            <span *ngIf="!isSubmitting">التحقق من الرمز</span>
            <span *ngIf="isSubmitting">جاري التحقق...</span>
          </button>

          <div class="actions">
            <button type="button" class="resend-btn" (click)="resendOtp()" [disabled]="resendCountdown > 0">
              <span *ngIf="resendCountdown === 0">إعادة إرسال الرمز</span>
              <span *ngIf="resendCountdown > 0">إعادة إرسال خلال {{ resendCountdown }} ثانية</span>
            </button>
            
            <button type="button" class="show-otp-btn" (click)="toggleOtpTooltip()">
              {{ showOtpTooltip ? 'إخفاء الرمز' : 'عرض الرمز المرسل' }}
            </button>
          </div>
        </form>

        <!-- Error Alert -->
        <div class="alert alert-error" *ngIf="errorMessage">
          {{ errorMessage }}
        </div>

        <!-- Success Alert -->
        <div class="alert alert-success" *ngIf="successMessage">
          {{ successMessage }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .otp-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: 'Cairo', sans-serif;
    }

    .otp-card {
      background: white;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      padding: 40px;
      width: 100%;
      max-width: 500px;
      direction: rtl;
    }

    .header {
      text-align: center;
      margin-bottom: 30px;
    }

    .header h1 {
      color: #2c3e50;
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 10px;
    }

    .header p {
      color: #7f8c8d;
      font-size: 16px;
    }

    .email-info {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 10px;
      margin-bottom: 20px;
      text-align: center;
    }

    .email-label {
      font-weight: 600;
      color: #2c3e50;
      margin-left: 10px;
    }

    .email-value {
      color: #667eea;
      font-weight: 500;
    }

    .otp-tooltip {
      background: #e8f4fd;
      border: 2px solid #3498db;
      border-radius: 15px;
      padding: 20px;
      margin-bottom: 20px;
      position: relative;
      text-align: center;
    }

    .tooltip-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    .tooltip-title {
      font-weight: 600;
      color: #2c3e50;
    }

    .otp-code {
      font-size: 24px;
      font-weight: 700;
      color: #3498db;
      letter-spacing: 5px;
      background: white;
      padding: 10px 20px;
      border-radius: 10px;
      border: 2px solid #3498db;
    }

    .copy-btn {
      background: #3498db;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
      font-family: 'Cairo', sans-serif;
      transition: background 0.3s ease;
    }

    .copy-btn:hover {
      background: #2980b9;
    }

    .close-tooltip {
      position: absolute;
      top: 10px;
      left: 15px;
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: #7f8c8d;
    }

    .otp-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    label {
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 15px;
      font-size: 16px;
      text-align: center;
    }

    .otp-inputs {
      display: flex;
      gap: 10px;
      justify-content: center;
      margin-bottom: 10px;
    }

    .otp-input {
      width: 50px;
      height: 50px;
      text-align: center;
      font-size: 20px;
      font-weight: 600;
      border: 2px solid #e1e8ed;
      border-radius: 10px;
      transition: all 0.3s ease;
      font-family: 'Cairo', sans-serif;
    }

    .otp-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .otp-input.error {
      border-color: #e74c3c;
    }

    .error-message {
      color: #e74c3c;
      font-size: 12px;
      text-align: center;
    }

    .submit-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 15px;
      border-radius: 10px;
      font-size: 18px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-family: 'Cairo', sans-serif;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
    }

    .submit-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .actions {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-top: 20px;
    }

    .resend-btn, .show-otp-btn {
      background: none;
      border: 2px solid #667eea;
      color: #667eea;
      padding: 12px;
      border-radius: 10px;
      cursor: pointer;
      font-family: 'Cairo', sans-serif;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .resend-btn:hover:not(:disabled), .show-otp-btn:hover {
      background: #667eea;
      color: white;
    }

    .resend-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .alert {
      padding: 15px;
      border-radius: 10px;
      margin-top: 20px;
      text-align: center;
      font-weight: 500;
    }

    .alert-error {
      background: #fee;
      color: #e74c3c;
      border: 1px solid #fcc;
    }

    .alert-success {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }

    @media (max-width: 768px) {
      .otp-card {
        padding: 30px 20px;
        margin: 20px;
      }
      
      .header h1 {
        font-size: 24px;
      }

      .otp-inputs {
        gap: 8px;
      }

      .otp-input {
        width: 45px;
        height: 45px;
        font-size: 18px;
      }
    }
  `]
})
export class OtpValidationComponent implements OnInit {
  otpForm: FormGroup;
  companyEmail: string = '';
  sentOtp: string = '123456'; // This should come from the backend
  showOtpTooltip = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  resendCountdown = 0;

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private router: Router
  ) {
    this.otpForm = this.fb.group({
      otp1: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      otp2: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      otp3: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      otp4: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      otp5: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]],
      otp6: ['', [Validators.required, Validators.pattern(/^[0-9]$/)]]
    });

    // Add computed property for OTP validation
    this.otpForm.addControl('otp', this.fb.control(''));
    this.updateOtpValue();
  }

  ngOnInit(): void {
    this.companyEmail = localStorage.getItem('companyEmail') || '';
    if (!this.companyEmail) {
      this.router.navigate(['/signup']);
      return;
    }

    // Start resend countdown
    this.startResendCountdown();
  }

  updateOtpValue(): void {
    const otpValue = Object.values(this.otpForm.value)
      .filter(val => val !== '')
      .join('');
    
    this.otpForm.patchValue({ otp: otpValue });
  }

  onOtpInput(event: any, position: number): void {
    const input = event.target;
    const value = input.value;
    
    if (value && position < 6) {
      const nextInput = document.querySelector(`input[formControlName="otp${position + 1}"]`) as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
    
    this.updateOtpValue();
  }

  onOtpKeydown(event: any, position: number): void {
    if (event.key === 'Backspace' && !event.target.value && position > 1) {
      const prevInput = document.querySelector(`input[formControlName="otp${position - 1}"]`) as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
      }
    }
  }

  toggleOtpTooltip(): void {
    this.showOtpTooltip = !this.showOtpTooltip;
  }

  hideOtpTooltip(): void {
    this.showOtpTooltip = false;
  }

  copyOtp(): void {
    navigator.clipboard.writeText(this.sentOtp).then(() => {
      // Show temporary success message
      const originalText = this.copyOtp;
      this.copyOtp = () => {};
      setTimeout(() => {
        this.copyOtp = originalText;
      }, 2000);
    });
  }

  startResendCountdown(): void {
    this.resendCountdown = 60;
    const interval = setInterval(() => {
      this.resendCountdown--;
      if (this.resendCountdown <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  resendOtp(): void {
    // This would call the backend to resend OTP
    this.successMessage = 'تم إعادة إرسال رمز التحقق';
    this.startResendCountdown();
    
    setTimeout(() => {
      this.successMessage = '';
    }, 3000);
  }

  async onSubmit(): Promise<void> {
    if (this.otpForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      const otpValue = this.otpForm.get('otp')?.value;
      
      const otpData: CheckOTPinputDto = {
        email: this.companyEmail,
        otp: otpValue
      };

      const result = await this.companyService.validateOTP(otpData).toPromise();
      
      if (result?.success) {
        this.successMessage = 'تم التحقق من الرمز بنجاح';
        setTimeout(() => {
          this.router.navigate(['/set-password']);
        }, 1500);
      } else {
        this.errorMessage = result?.message || 'رمز التحقق غير صحيح';
      }
    } catch (error) {
      this.errorMessage = 'حدث خطأ في الاتصال بالخادم';
      console.error('OTP validation error:', error);
    } finally {
      this.isSubmitting = false;
    }
  }
}





