package com.findback.controller;

import com.findback.dto.ReportRequest;
import com.findback.model.*;
import com.findback.service.ReportService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:4200")
public class ReportController {
    private final ReportService service;

    public ReportController(ReportService service) {
        this.service = service;
    }

    @GetMapping
    public List<Report> findAll(
        @RequestParam(required = false) ReportType type,
        @RequestParam(required = false) String category,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String location
    ) {
        return service.findAll(type, category, keyword, location);
    }

    @GetMapping("/{id}")
    public Report findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Report create(@Valid @RequestBody ReportRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public Report update(@PathVariable Long id, @Valid @RequestBody ReportRequest request) {
        return service.update(id, request);
    }

    @PatchMapping("/{id}/status")
    public Report updateStatus(@PathVariable Long id, @RequestParam ReportStatus status) {
        return service.updateStatus(id, status);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
