import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CompanyService } from '../../services/company.service';
import { RegisterCompanyInputDto } from '../../models/company.models';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="signup-container">
      <div class="signup-card">
        <div class="header">
          <h1>تسجيل شركة جديدة</h1>
          <p>أدخل بيانات شركتك لإكمال التسجيل</p>
        </div>

        <form [formGroup]="signupForm" (ngSubmit)="onSubmit()" class="signup-form">
          <!-- Company Arabic Name -->
          <div class="form-group">
            <label for="arabicName">اسم الشركة بالعربية *</label>
            <input 
              type="text" 
              id="arabicName" 
              formControlName="arabicName"
              placeholder="أدخل اسم الشركة بالعربية"
              class="form-control"
              [class.error]="isFieldInvalid('arabicName')"
            >
            <div class="error-message" *ngIf="isFieldInvalid('arabicName')">
              اسم الشركة بالعربية مطلوب
            </div>
          </div>

          <!-- Company English Name -->
          <div class="form-group">
            <label for="englishName">اسم الشركة بالإنجليزية *</label>
            <input 
              type="text" 
              id="englishName" 
              formControlName="englishName"
              placeholder="أدخل اسم الشركة بالإنجليزية"
              class="form-control"
              [class.error]="isFieldInvalid('englishName')"
            >
            <div class="error-message" *ngIf="isFieldInvalid('englishName')">
              اسم الشركة بالإنجليزية مطلوب
            </div>
          </div>

          <!-- Email Address -->
          <div class="form-group">
            <label for="email">البريد الإلكتروني *</label>
            <input 
              type="email" 
              id="email" 
              formControlName="email"
              placeholder="أدخل البريد الإلكتروني"
              class="form-control"
              [class.error]="isFieldInvalid('email')"
            >
            <div class="error-message" *ngIf="isFieldInvalid('email')">
              <span *ngIf="signupForm.get('email')?.hasError('required')">البريد الإلكتروني مطلوب</span>
              <span *ngIf="signupForm.get('email')?.hasError('email')">يرجى إدخال بريد إلكتروني صحيح</span>
            </div>
          </div>

          <!-- Phone Number -->
          <div class="form-group">
            <label for="phoneNumber">رقم الهاتف</label>
            <input 
              type="tel" 
              id="phoneNumber" 
              formControlName="phoneNumber"
              placeholder="أدخل رقم الهاتف (اختياري)"
              class="form-control"
              [class.error]="isFieldInvalid('phoneNumber')"
            >
            <div class="error-message" *ngIf="isFieldInvalid('phoneNumber')">
              يرجى إدخال رقم هاتف صحيح
            </div>
          </div>

          <!-- Website URL -->
          <div class="form-group">
            <label for="websiteUrl">رابط الموقع الإلكتروني</label>
            <input 
              type="url" 
              id="websiteUrl" 
              formControlName="websiteUrl"
              placeholder="أدخل رابط الموقع (اختياري)"
              class="form-control"
              [class.error]="isFieldInvalid('websiteUrl')"
            >
            <div class="error-message" *ngIf="isFieldInvalid('websiteUrl')">
              يرجى إدخال رابط صحيح
            </div>
          </div>

          <!-- Company Logo -->
          <div class="form-group">
            <label for="logo">شعار الشركة</label>
            <div class="logo-upload">
              <input 
                type="file" 
                id="logo" 
                (change)="onFileSelected($event)"
                accept="image/*"
                class="file-input"
              >
              <label for="logo" class="file-label">
                <span class="upload-icon">📁</span>
                <span>اختر ملف الصورة</span>
              </label>
            </div>
            
            <!-- Logo Preview -->
            <div class="logo-preview" *ngIf="logoPreview">
              <img [src]="logoPreview" alt="معاينة الشعار" class="preview-image">
              <button type="button" (click)="removeLogo()" class="remove-logo">إزالة</button>
            </div>
          </div>

          <!-- Submit Button -->
          <button 
            type="submit" 
            class="submit-btn"
            [disabled]="signupForm.invalid || isSubmitting"
          >
            <span *ngIf="!isSubmitting">تسجيل الشركة</span>
            <span *ngIf="isSubmitting">جاري التسجيل...</span>
          </button>
        </form>

        <!-- Error Alert -->
        <div class="alert alert-error" *ngIf="errorMessage">
          {{ errorMessage }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .signup-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      font-family: 'Cairo', sans-serif;
    }

    .signup-card {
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

    .signup-form {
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

    .form-control {
      padding: 12px 16px;
      border: 2px solid #e1e8ed;
      border-radius: 10px;
      font-size: 16px;
      transition: all 0.3s ease;
      font-family: 'Cairo', sans-serif;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-control.error {
      border-color: #e74c3c;
    }

    .error-message {
      color: #e74c3c;
      font-size: 12px;
      margin-top: 5px;
    }

    .logo-upload {
      position: relative;
    }

    .file-input {
      position: absolute;
      opacity: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }

    .file-label {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      border: 2px dashed #bdc3c7;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.3s ease;
      background: #f8f9fa;
    }

    .file-label:hover {
      border-color: #667eea;
      background: #f0f2ff;
    }

    .upload-icon {
      font-size: 20px;
    }

    .logo-preview {
      margin-top: 15px;
      text-align: center;
    }

    .preview-image {
      max-width: 150px;
      max-height: 150px;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }

    .remove-logo {
      background: #e74c3c;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      margin-top: 10px;
      cursor: pointer;
      font-family: 'Cairo', sans-serif;
      transition: background 0.3s ease;
    }

    .remove-logo:hover {
      background: #c0392b;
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

    @media (max-width: 768px) {
      .signup-card {
        padding: 30px 20px;
        margin: 20px;
      }
      
      .header h1 {
        font-size: 24px;
      }
    }
  `]
})
export class SignUpComponent implements OnInit {
  signupForm: FormGroup;
  logoPreview: string | null = null;
  selectedFile: File | null = null;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      arabicName: ['', [Validators.required]],
      englishName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]],
      websiteUrl: ['', [Validators.pattern(/^https?:\/\/.+/)]],
      logoPath: ['']
    });
  }

  ngOnInit(): void {}

  isFieldInvalid(fieldName: string): boolean {
    const field = this.signupForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        this.errorMessage = 'حجم الملف يجب أن يكون أقل من 5 ميجابايت';
        return;
      }

      if (!file.type.startsWith('image/')) {
        this.errorMessage = 'يرجى اختيار ملف صورة صحيح';
        return;
      }

      this.selectedFile = file;
      this.logoPreview = URL.createObjectURL(file);
      this.errorMessage = '';
    }
  }

  removeLogo(): void {
    this.selectedFile = null;
    this.logoPreview = null;
    this.signupForm.patchValue({ logoPath: '' });
  }

  async onSubmit(): Promise<void> {
    if (this.signupForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    try {
      const formData: RegisterCompanyInputDto = this.signupForm.value;
      
      // Upload logo if selected
      if (this.selectedFile) {
        const uploadResult = await this.companyService.uploadLogo(this.selectedFile).toPromise();
        if (uploadResult?.success && uploadResult.data) {
          formData.logoPath = uploadResult.data;
        }
      }

      // Register company
      const result = await this.companyService.registerCompany(formData).toPromise();
      
      if (result?.success) {
        // Store email for OTP validation
        localStorage.setItem('companyEmail', formData.email);
        this.router.navigate(['/otp-validation']);
      } else {
        this.errorMessage = result?.message || 'حدث خطأ أثناء التسجيل';
      }
    } catch (error) {
      this.errorMessage = 'حدث خطأ في الاتصال بالخادم';
      console.error('Registration error:', error);
    } finally {
      this.isSubmitting = false;
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.signupForm.controls).forEach(key => {
      const control = this.signupForm.get(key);
      control?.markAsTouched();
    });
  }
}





