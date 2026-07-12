import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { fmtData, fmtEuro, totalDia, type Pagamento, type Trabalho } from "./storage";

export function exportarPDF(trabalhos: Trabalho[], pagamentos: Pagamento[]) {
  const doc = new jsPDF();
  const totalGanho = trabalhos.reduce((s, t) => s + totalDia(t), 0);
  const totalPago = pagamentos.reduce((s, p) => s + p.valor, 0);
  const pendente = totalGanho - totalPago;

  doc.setFontSize(18);
  doc.text("Informe de Trabajos", 14, 18);
  doc.setFontSize(11);
  doc.text(`Generado el: ${new Date().toLocaleDateString("es-ES")}`, 14, 25);

  autoTable(doc, {
    startY: 32,
    head: [["Fecha", "Horas", "€/h", "Desplazamiento", "Total"]],
    body: trabalhos
      .slice()
      .sort((a, b) => a.data.localeCompare(b.data))
      .map((t) => [
        fmtData(t.data),
        `${t.horas}`,
        fmtEuro(t.valorHora),
        fmtEuro(t.deslocamento),
        fmtEuro(totalDia(t)),
      ]),
    styles: { fontSize: 10 },
    headStyles: { fillColor: [70, 100, 180] },
  });

  let y = (doc as any).lastAutoTable.finalY + 10;
  doc.setFontSize(14);
  doc.text("Pagos recibidos", 14, y);
  y += 4;

  autoTable(doc, {
    startY: y,
    head: [["Fecha", "Valor"]],
    body: pagamentos
      .slice()
      .sort((a, b) => a.data.localeCompare(b.data))
      .map((p) => [fmtData(p.data), fmtEuro(p.valor)]),
    styles: { fontSize: 10 },
    headStyles: { fillColor: [70, 150, 100] },
  });

  y = (doc as any).lastAutoTable.finalY + 10;
  doc.setFontSize(13);
  doc.text(`Total ganado: ${fmtEuro(totalGanho)}`, 14, y);
  doc.text(`Total recibido: ${fmtEuro(totalPago)}`, 14, y + 7);
  doc.setFont("helvetica", "bold");
  doc.text(`Saldo pendiente: ${fmtEuro(pendente)}`, 14, y + 14);

  doc.save(`informe-${new Date().toISOString().slice(0, 10)}.pdf`);
}