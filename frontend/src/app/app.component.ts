
import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Report, ReportRequest, ReportStatus, ReportType } from './report.model';
import { ReportService } from './report.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private fb = inject(FormBuilder);
  private reportsApi = inject(ReportService);

  reports: Report[] = [];
  loading = false;
  error = '';
  success = '';
  showForm = false;
  selectedType = 'ALL';
  keyword = '';
  category = '';
  location = '';
  selectedReport: Report | null = null;

  selectedImage: File | null = null;
  imagePreview: string | null = null;
  uploadingImage = false;

  reportForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    type: ['LOST' as ReportType, Validators.required],
    category: ['Electronics', Validators.required],
    description: ['', [Validators.required, Validators.maxLength(1500)]],
    location: ['', Validators.required],
    incidentDate: [new Date().toISOString().slice(0, 10), Validators.required],
    contactName: ['', Validators.required],
    contactEmail: ['', [Validators.required, Validators.email]],
    imageUrl: ['']
  });

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.loading = true;
    this.error = '';

    this.reportsApi.getReports({
      type: this.selectedType,
      keyword: this.keyword.trim(),
      category: this.category,
      location: this.location.trim()
    }).subscribe({
      next: data => {
        this.reports = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load reports. Check that the backend and database are running.';
        this.loading = false;
      }
    });
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      this.error = 'Only JPG, PNG and WEBP images are allowed.';
      input.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.error = 'Image size must be below 5MB.';
      input.value = '';
      return;
    }

    this.error = '';
    this.clearImagePreview();

    this.selectedImage = file;
    this.imagePreview = URL.createObjectURL(file);
  }

  private clearImagePreview(): void {
    if (this.imagePreview) {
      URL.revokeObjectURL(this.imagePreview);
    }

    this.imagePreview = null;
    this.selectedImage = null;
  }

  submitReport(): void {
    this.success = '';
    this.error = '';

    if (this.reportForm.invalid) {
      this.reportForm.markAllAsTouched();
      return;
    }

    if (this.selectedImage) {
      this.uploadingImage = true;

      this.reportsApi.uploadImage(this.selectedImage).subscribe({
        next: response => {
          this.uploadingImage = false;
          this.publishReport(response.imageUrl);
        },
        error: () => {
          this.uploadingImage = false;
          this.error = 'Image upload failed. Please try again.';
        }
      });
    } else {
      this.publishReport('');
    }
  }

  private publishReport(imageUrl: string): void {
    const payload = {
      ...this.reportForm.getRawValue(),
      imageUrl
    } as ReportRequest;

    this.reportsApi.createReport(payload).subscribe({
      next: () => {
        this.success = 'Your report has been published.';

        this.reportForm.reset({
          title: '',
          type: 'LOST',
          category: 'Electronics',
          description: '',
          location: '',
          incidentDate: new Date().toISOString().slice(0, 10),
          contactName: '',
          contactEmail: '',
          imageUrl: ''
        });

        this.clearImagePreview();
        this.showForm = false;
        this.loadReports();
      },
      error: () => {
        this.error = 'Could not publish the report. Please check the details and try again.';
      }
    });
  }

  viewReport(report: Report): void {
    this.selectedReport = report;
  }

  closeDetails(): void {
    this.selectedReport = null;
  }

  markResolved(report: Report): void {
    this.reportsApi.updateStatus(report.id, 'RESOLVED').subscribe({
      next: () => {
        this.success = 'Report marked as resolved.';
        this.selectedReport = null;
        this.loadReports();
      },
      error: () => this.error = 'Unable to update this report.'
    });
  }

  get openCount(): number {
    return this.reports.filter(r => r.status !== 'RESOLVED').length;
  }

  get lostCount(): number {
    return this.reports.filter(r => r.type === 'LOST').length;
  }

  get foundCount(): number {
    return this.reports.filter(r => r.type === 'FOUND').length;
  }

  trackById(_: number, report: Report): number {
    return report.id;
  }
}
