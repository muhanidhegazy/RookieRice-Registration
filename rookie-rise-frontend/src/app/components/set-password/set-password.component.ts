import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CompanyService } from '../../services/company.service';
import { SetPasswordInputDto } from '../../models/company.models';

@Component({
  selector: 'app-set-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="password-container">
      <div class="password-card">
        <div class="header">
          <h1>تعيين كلمة المرور</h1>
          <p>أدخل كلمة مرور قوية لحساب شركتك</p>
        </div>

        <form [formGroup]="passwordForm" (ngSubmit)="onSubmit()" class="password-form">
          <!-- New Password -->
          <div class="form-group">
            <label for="password">كلمة المرور الجديدة *</label>
            <div class="password-input-container">
              <input 
                [type]="showPassword ? 'text' : 'password'" 
                id="password" 
                formControlName="password"
                placeholder="أدخل كلمة المرور الجديدة"
                class="form-control password-input"
                [class.error]="isFieldInvalid('password')"
              >
              <button 
                type="button" 
                class="toggle-password"
                (click)="togglePassword()"
                [attr.aria-label]="showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'"
              >
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </button>
            </div>
            <div class="error-message" *ngIf="isFieldInvalid('password')">
              <span *ngIf="passwordForm.get('password')?.hasError('required')">كلمة المرور مطلوبة</span>
              <span *ngIf="passwordForm.get('password')?.hasError('minlength')">كلمة المرور يجب أن تكون 6 أحرف على الأقل</span>
              <span *ngIf="passwordForm.get('password')?.hasError('pattern')">كلمة المرور يجب أن تحتوي على حرف كبير، رمز خاص، ورقم</span>
            </div>
          </div>

          <!-- Confirm Password -->
          <div class="form-group">
            <label for="confirmPassword">تأكيد كلمة المرور *</label>
            <div class="password-input-container">
              <input 
                [type]="showConfirmPassword ? 'text' : 'password'" 
                id="confirmPassword" 
                formControlName="confirmPassword"
                placeholder="أعد إدخال كلمة المرور"
                class="form-control password-input"
                [class.error]="isFieldInvalid('confirmPassword')"
              >
              <button 
                type="button" 
                class="toggle-password"
                (click)="toggleConfirmPassword()"
                [attr.aria-label]="showConfirmPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'"
              >
                {{ showConfirmPassword ? '👁️' : '👁️‍🗨️' }}
              </button>
            </div>
            <div class="error-message" *ngIf="isFieldInvalid('confirmPassword')">
              <span *ngIf="passwordForm.get('confirmPassword')?.hasError('required')">تأكيد كلمة المرور مطلوب</span>
              <span *ngIf="passwordForm.get('confirmPassword')?.hasError('passwordMismatch')">كلمة المرور غير متطابقة</span>
            </div>
          </div>

          <!-- Password Requirements -->
          <div class="password-requirements">
            <h3>متطلبات كلمة المرور:</h3>
            <ul>
              <li [class.valid]="hasMinLength" [class.invalid]="!hasMinLength">
                <span class="requirement-icon">{{ hasMinLength ? '✅' : '❌' }}</span>
                على الأقل 6 أحرف
              </li>
              <li [class.valid]="hasCapitalLetter" [class.invalid]="!hasCapitalLetter">
                <span class="requirement-icon">{{ hasCapitalLetter ? '✅' : '❌' }}</span>
                حرف كبير واحد على الأقل
              </li>
              <li [class.valid]="hasSpecialChar" [class.invalid]="!hasSpecialChar">
                <span class="requirement-icon">{{ hasSpecialChar ? '✅' : '❌' }}</span>
                رمز خاص واحد على الأقل
              </li>
              <li [class.valid]="hasNumber" [class.invalid]="!hasNumber">
                <span class="requirement-icon">{{ hasNumber ? '✅' : '❌' }}</span>
                رقم واحد على الأقل
              </li>
              <li [class.valid]="passwordsMatch" [class.invalid]="!passwordsMatch">
                <span class="requirement-icon">{{ passwordsMatch ? '✅' : '❌' }}</span>
                تطابق كلمتي المرور
              </li>
            </ul>
          </div>

          <!-- Submit Button -->
          <button 
            type="submit" 
            class="submit-btn"
            [disabled]="passwordForm.invalid || isSubmitting"
          >
            <span *ngIf="!isSubmitting">تعيين كلمة المرور</span>
            <span *ngIf="isSubmitting">جاري التعيين...</span>
          </button>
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
    .password-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: 'Cairo', sans-serif;
    }

    .password-card {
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

    .password-form {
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
      margin-bottom: 8px;
      font-size: 14px;
    }

    .password-input-container {
      position: relative;
      display: flex;
      align-items: center;
    }

    .password-input {
      flex: 1;
      padding: 12px 16px;
      padding-left: 50px;
      border: 2px solid #e1e8ed;
      border-radius: 10px;
      font-size: 16px;
      transition: all 0.3s ease;
      font-family: 'Cairo', sans-serif;
    }

    .password-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .password-input.error {
      border-color: #e74c3c;
    }

    .toggle-password {
      position: absolute;
      right: 12px;
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      padding: 5px;
      border-radius: 5px;
      transition: background 0.3s ease;
    }

    .toggle-password:hover {
      background: #f8f9fa;
    }

    .error-message {
      color: #e74c3c;
      font-size: 12px;
      margin-top: 5px;
    }

    .password-requirements {
      background: #f8f9fa;
      border-radius: 10px;
      padding: 20px;
      margin-top: 10px;
    }

    .password-requirements h3 {
      color: #2c3e50;
      font-size: 16px;
      margin-bottom: 15px;
      text-align: center;
    }

    .password-requirements ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .password-requirements li {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      padding: 8px 12px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .password-requirements li.valid {
      background: #d4edda;
      color: #155724;
    }

    .password-requirements li.invalid {
      background: #f8d7da;
      color: #721c24;
    }

    .requirement-icon {
      font-size: 16px;
      min-width: 20px;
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
      margin-top: 10px;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
    }

    .submit-btn:disabled {
      opacity: 0.6;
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
      .password-card {
        padding: 30px 20px;
        margin: 20px;
      }
      
      .header h1 {
        font-size: 24px;
      }
    }
  `]
})
export class SetPasswordComponent implements OnInit {
  passwordForm: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private router: Router
  ) {
    this.passwordForm = this.fb.group({
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[0-9]).*$/)
      ]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    // Check if user came from OTP validation
    const companyEmail = localStorage.getItem('companyEmail');
    if (!companyEmail) {
      this.router.navigate(['/signup']);
    }
  }

  passwordMatchValidator(group: FormGroup): {[key: string]: any} | null {
    const password = group.get('password');
    const confirmPassword = group.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { 'passwordMismatch': true };
    }
    
    return null;
  }

  get hasMinLength(): boolean {
    const password = this.passwordForm.get('password')?.value;
    return password && password.length >= 6;
  }

  get hasCapitalLetter(): boolean {
    const password = this.passwordForm.get('password')?.value;
    return password && /[A-Z]/.test(password);
  }

  get hasSpecialChar(): boolean {
    const password = this.passwordForm.get('password')?.value;
    return password && /[!@#$%^&*]/.test(password);
  }

  get hasNumber(): boolean {
    const password = this.passwordForm.get('password')?.value;
    return password && /[0-9]/.test(password);
  }

  get passwordsMatch(): boolean {
    const password = this.passwordForm.get('password')?.value;
    const confirmPassword = this.passwordForm.get('confirmPassword')?.value;
    return password && confirmPassword && password === confirmPassword;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.passwordForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  async onSubmit(): Promise<void> {
    if (this.passwordForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      const passwordData: SetPasswordInputDto = {
        companyId: 'temp-id', // This should come from the backend after OTP validation
        password: this.passwordForm.get('password')?.value
      };

      const result = await this.companyService.setPassword(passwordData).toPromise();
      
      if (result?.success) {
        this.successMessage = 'تم تعيين كلمة المرور بنجاح';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      } else {
        this.errorMessage = result?.message || 'حدث خطأ أثناء تعيين كلمة المرور';
      }
    } catch (error) {
      this.errorMessage = 'حدث خطأ في الاتصال بالخادم';
      console.error('Set password error:', error);
    } finally {
      this.isSubmitting = false;
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.passwordForm.controls).forEach(key => {
      const control = this.passwordForm.get(key);
      control?.markAsTouched();
    });
  }
}





