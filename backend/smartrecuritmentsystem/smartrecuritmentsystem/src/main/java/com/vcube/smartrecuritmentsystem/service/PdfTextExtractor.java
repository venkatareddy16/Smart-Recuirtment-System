package com.vcube.smartrecuritmentsystem.service;


import java.io.File;
import java.io.IOException;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Component;

@Component
public class PdfTextExtractor {

    public String extractText(String filePath) throws IOException {
    	
    	
    	String actualFileName = filePath.substring(filePath.indexOf("_") + 1);
    	
    	String downloadPath = System.getProperty("user.home")
                + File.separator + "Downloads"
                + File.separator + actualFileName;

        File file = new File(downloadPath);

        if (!file.exists()) {
            throw new IOException("Resume PDF not found: " + downloadPath);
        }

        try (PDDocument document = Loader.loadPDF(file)) {

            PDFTextStripper stripper = new PDFTextStripper();

            String text = stripper.getText(document);

            if (text == null || text.isBlank()) {
                throw new IOException("No readable text found in PDF");
            }

            return text;
        }
    }
}
