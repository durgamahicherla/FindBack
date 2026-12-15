import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Report, ReportRequest, ReportStatus, ReportType } from './report.model';



@Injectable({ providedIn: 'root' })
export class ReportService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://findback-api-2sq9.onrender.com/api/reports';

    uploadImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<{ imageUrl: string }>(
      'https://findback-api-2sq9.onrender.com/api/images',
      formData
    );
  }

  getReports(filters: { type?: string; keyword?: string; category?: string; location?: string } = {}): Observable<Report[]> {
    let params = new HttpParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'ALL') params = params.set(key, value);
    });
    return this.http.get<Report[]>(this.apiUrl, { params });
  }

  getReport(id: number): Observable<Report> {
    return this.http.get<Report>(`${this.apiUrl}/${id}`);
  }

  createReport(payload: ReportRequest): Observable<Report> {
    return this.http.post<Report>(this.apiUrl, payload);
  }

  updateStatus(id: number, status: ReportStatus): Observable<Report> {
    return this.http.patch<Report>(`${this.apiUrl}/${id}/status`, null, { params: { status } });
  }

  deleteReport(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
