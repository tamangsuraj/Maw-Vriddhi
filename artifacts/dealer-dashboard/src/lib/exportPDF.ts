import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function exportElementAsPDF(
  element: HTMLElement,
  filename: string,
  title?: string
) {
  // Ensure a clean export background regardless of theme/styles.
  const originalBg = element.style.background;
  element.style.background = "#ffffff";

  const canvas = await html2canvas(element, {
    scale: Math.min(2, window.devicePixelRatio || 2),
    useCORS: true,
    allowTaint: true,
    logging: false,
    backgroundColor: "#ffffff",
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
    scrollX: 0,
    scrollY: -window.scrollY,
    onclone: (doc) => {
      // Avoid sticky overlays affecting capture.
      doc.querySelectorAll("[data-pdf-ignore='true']").forEach((el) => el.remove());
    },
  });

  element.style.background = originalBg;

  const imgData = canvas.toDataURL("image/png");
  const imgWidth = 297;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  const pdf = new jsPDF({
    orientation: imgHeight > imgWidth ? "portrait" : "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageHeight = pdf.internal.pageSize.getHeight();

  if (title) {
    pdf.setFontSize(11);
    pdf.setTextColor(16, 185, 129);
    pdf.text(title, 10, 10);
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.text(`Generated: ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}`, 10, 16);
  }

  const topOffset = title ? 20 : 5;
  const availableHeight = pageHeight - topOffset;

  if (imgHeight <= availableHeight) {
    pdf.addImage(imgData, "PNG", 5, topOffset, imgWidth - 10, imgHeight);
  } else {
    let yPos = 0;
    let isFirstPage = true;
    while (yPos < imgHeight) {
      const sliceHeight = Math.min(availableHeight, imgHeight - yPos);
      const sliceCanvas = document.createElement("canvas");
      sliceCanvas.width = canvas.width;
      sliceCanvas.height = (sliceHeight / imgHeight) * canvas.height;
      const ctx = sliceCanvas.getContext("2d")!;
      ctx.drawImage(
        canvas,
        0, (yPos / imgHeight) * canvas.height,
        canvas.width, sliceCanvas.height,
        0, 0,
        canvas.width, sliceCanvas.height
      );
      const sliceData = sliceCanvas.toDataURL("image/png");
      if (!isFirstPage) pdf.addPage();
      const renderOffset = isFirstPage ? topOffset : 5;
      pdf.addImage(sliceData, "PNG", 5, renderOffset, imgWidth - 10, sliceHeight);
      yPos += sliceHeight;
      isFirstPage = false;
    }
  }

  // More reliable download across browsers than pdf.save in some cases.
  const blob = pdf.output("blob");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
