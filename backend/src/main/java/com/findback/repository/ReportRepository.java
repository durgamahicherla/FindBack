package com.findback.repository;

import com.findback.model.Report;
import com.findback.model.ReportType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {
    @Query("""
        SELECT r FROM Report r
        WHERE (:type IS NULL OR r.type = :type)
          AND (:category IS NULL OR LOWER(r.category) = LOWER(:category))
          AND (:keyword IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(r.description) LIKE LOWER(CONCAT('%', :keyword, '%')))
          AND (:location IS NULL OR LOWER(r.location) LIKE LOWER(CONCAT('%', :location, '%')))
        ORDER BY r.createdAt DESC
        """)
    List<Report> search(
        @Param("type") ReportType type,
        @Param("category") String category,
        @Param("keyword") String keyword,
        @Param("location") String location
    );
}
