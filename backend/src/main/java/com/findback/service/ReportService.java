package com.findback.service;

import com.findback.dto.ReportRequest;
import com.findback.model.*;
import com.findback.repository.ReportRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class ReportService {
    private final ReportRepository repository;

    public ReportService(ReportRepository repository) {
        this.repository = repository;
    }

    public List<Report> findAll(ReportType type, String category, String keyword, String location) {
        return repository.search(type, blankToNull(category), blankToNull(keyword), blankToNull(location));
    }

    public Report findById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Report not found"));
    }

    public Report create(ReportRequest request) {
        Report report = new Report();
        apply(report, request);
        report.setStatus(ReportStatus.OPEN);
        return repository.save(report);
    }

    public Report update(Long id, ReportRequest request) {
        Report report = findById(id);
        apply(report, request);
        return repository.save(report);
    }

    public Report updateStatus(Long id, ReportStatus status) {
        Report report = findById(id);
        report.setStatus(status);
        return repository.save(report);
    }

    public void delete(Long id) {
        Report report = findById(id);
        repository.delete(report);
    }

    private void apply(Report report, ReportRequest request) {
        report.setTitle(request.title().trim());
        report.setDescription(request.description().trim());
        report.setType(request.type());
        report.setCategory(request.category().trim());
        report.setLocation(request.location().trim());
        report.setContactName(request.contactName().trim());
        report.setContactEmail(request.contactEmail().trim());
        report.setImageUrl(blankToNull(request.imageUrl()));
        report.setIncidentDate(request.incidentDate());
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
