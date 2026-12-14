package com.findback.dto;

import com.findback.model.ReportType;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record ReportRequest(
    @NotBlank @Size(max = 100) String title,
    @NotBlank @Size(max = 1500) String description,
    @NotNull ReportType type,
    @NotBlank @Size(max = 60) String category,
    @NotBlank @Size(max = 150) String location,
    @NotBlank @Size(max = 80) String contactName,
    @NotBlank @Email @Size(max = 120) String contactEmail,
    @Size(max = 500) String imageUrl,
    @NotNull @PastOrPresent LocalDate incidentDate
) {}
