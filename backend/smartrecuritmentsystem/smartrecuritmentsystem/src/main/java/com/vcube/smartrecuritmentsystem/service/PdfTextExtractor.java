package com.vcube.smartrecuritmentsystem.service;


import java.io.File;
import java.io.IOException;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Component;

@Component
public class PdfTextExtractor {

    public String extractText(String fileName) throws IOException {

        File file = new File("uploads/resumes", fileName);

        if (!file.exists()) {
            throw new IOException("Resume PDF not found: " + file.getAbsolutePath());
        }

        try (PDDocument document = Loader.loadPDF(file)) {

            PDFTextStripper stripper = new PDFTextStripper();

            return stripper.getText(document);
        }
    }
}