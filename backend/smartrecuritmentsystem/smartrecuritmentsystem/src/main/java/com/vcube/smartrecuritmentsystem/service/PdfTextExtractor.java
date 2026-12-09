
package com.vcube.smartrecuritmentsystem.service;

import java.io.File;
import java.io.IOException;

import org.springframework.stereotype.Component;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;



@Component
public class PdfTextExtractor {

    public String extractText(String fileName) throws IOException {
    	
    	  // Remove UUID prefix from filename
        String actualFileName = fileName.substring(
                fileName.indexOf("_") + 1
        );


        // Get Downloads folder path
        String downloadPath = System.getProperty("user.home")
                + File.separator + "Downloads"
                + File.separator + actualFileName;

        // Locate the PDF file
        File file = new File(downloadPath);

        // Check whether PDF exists
        if (!file.exists()) {
            throw new IOException("Resume PDF not found: " + downloadPath);
        }

        // Load PDF and extract text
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
