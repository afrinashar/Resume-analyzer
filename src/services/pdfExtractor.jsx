import * as pdfjsLib from "pdfjs-dist";

// PDF Worker
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

/**
 * Extract all text from a PDF file.
 * @param {File} file
 * @returns {Promise<{text:string,pages:number}>}
 */
export async function extractPDFText(file) {
  try {
    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: buffer,
    }).promise;

    let fullText = "";

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);

      const content = await page.getTextContent();

      const pageText = content.items
        .map((item) => item.str)
        .join(" ");

      fullText += `\n${pageText}`;
    }

    if (!fullText.trim()) {
      throw new Error("This PDF does not contain readable text. Try exporting a text-based PDF or use OCR first.");
    }

    return {
      text: fullText.trim(),
      pages: pdf.numPages,
    };
  } catch (error) {
    console.error(error);

    throw new Error("Unable to read PDF.");
  }
}