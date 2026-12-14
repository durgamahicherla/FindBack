
package com.findback.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.Set;
import java.util.UUID;

@Service
public class ImageStorageService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    private static final Set<String> ALLOWED_TYPES =
        Set.of("image/jpeg", "image/png", "image/webp");

    public String store(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select an image.");
        }

        if (!ALLOWED_TYPES.contains(file.getContentType())) {
            throw new IllegalArgumentException("Only JPG, PNG and WEBP images are allowed.");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException("Image size must be below 5MB.");
        }

        String extension = StringUtils.getFilenameExtension(file.getOriginalFilename());

        if (extension == null ||
            !Set.of("jpg", "jpeg", "png", "webp")
                .contains(extension.toLowerCase())) {
            throw new IllegalArgumentException("Invalid image extension.");
        }

        Path directory = Paths.get(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(directory);

        String filename = UUID.randomUUID() + "." + extension.toLowerCase();
        Path destination = directory.resolve(filename).normalize();

        if (!destination.startsWith(directory)) {
            throw new IllegalArgumentException("Invalid file path.");
        }

        Files.copy(file.getInputStream(), destination,
                   StandardCopyOption.REPLACE_EXISTING);

        return filename;
    }
}
