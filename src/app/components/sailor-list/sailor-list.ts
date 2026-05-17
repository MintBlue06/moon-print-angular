import { Component, OnInit } from '@angular/core';
import printJS from 'print-js';
import jsPDF from 'jspdf';
//import html2canvas from 'html2canvas';
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

export interface Senshi {
  id: number;
  nombre: string;
  civil: string;
  elemento: string;
  poder: number;
  activa: boolean;
  equipo: 'Internas' | 'Externas';
  imagen: string; // URL de imagen
}

@Component({
  selector: 'app-sailor-list',
  templateUrl: './sailor-list.html',
  styleUrls: ['./sailor-list.scss'],
  standalone: true,
})
export class SailorList implements OnInit {
  senshi: Senshi[] = [
    {
      id: 1,
      nombre: 'Sailor Moon',
      civil: 'Usagi Tsukino',
      elemento: 'Luna / Amor',
      poder: 100,
      activa: true,
      equipo: 'Internas',
      imagen: 'moon.jpg',
    },
    {
      id: 2,
      nombre: 'Sailor Mercury',
      civil: 'Ami Mizuno',
      elemento: 'Agua / Hielo',
      poder: 82,
      activa: true,
      equipo: 'Internas',
      imagen: 'mercury.jpg',
    },
    {
      id: 3,
      nombre: 'Sailor Mars',
      civil: 'Rei Hino',
      elemento: 'Fuego',
      poder: 87,
      activa: true,
      equipo: 'Internas',
      imagen: 'mars.jpg',
    },
    {
      id: 4,
      nombre: 'Sailor Jupiter',
      civil: 'Makoto Kino',
      elemento: 'Rayo / Madera',
      poder: 90,
      activa: true,
      equipo: 'Internas',
      imagen: 'jupiter.jpg',
    },
    {
      id: 5,
      nombre: 'Sailor Venus',
      civil: 'Minako Aino',
      elemento: 'Amor / Metal',
      poder: 88,
      activa: true,
      equipo: 'Internas',
      imagen: 'venus.jpg',
    },
    {
      id: 6,
      nombre: 'Sailor Saturn',
      civil: 'Hotaru Tomoe',
      elemento: 'Destrucción / Silencio',
      poder: 95,
      activa: false,
      equipo: 'Externas',
      imagen: 'saturn.jpg',
    },
    {
      id: 7,
      nombre: 'Sailor Uranus',
      civil: 'Haruka Tenoh',
      elemento: 'Cielo / Viento',
      poder: 91,
      activa: false,
      equipo: 'Externas',
      imagen: 'uranus.jpg',
    },
    {
      id: 8,
      nombre: 'Sailor Neptune',
      civil: 'Michiru Kaioh',
      elemento: 'Mar / Música',
      poder: 89,
      activa: false,
      equipo: 'Externas',
      imagen: 'neptune.jpg',
    },
    {
      id: 9,
      nombre: 'Sailor Pluto',
      civil: 'Setsuna Meioh',
      elemento: 'Tiempo',
      poder: 93,
      activa: false,
      equipo: 'Externas',
      imagen: 'pluto.jpg',
    },
  ];

  ngOnInit(): void {}

  // ─────────────────────────────────────────────
  // Procesamiento del listado antes de imprimir
  // Transforma campos booleanos y normaliza datos
  // ─────────────────────────────────────────────
  procesarListado(lista: Senshi[]): any[] {
    return lista.map((s) => ({
      id: s.id,
      nombre: s.nombre,
      civil: s.civil,
      elemento: s.elemento,
      poder: `${s.poder}/100`,
      estado: s.activa ? 'Activa' : 'Inactiva', // boolean → string legible
      equipo: s.equipo,
    }));
  }

  // ─────────────────────────────────────────────
  // 1. PRINT-JS — Imprimir JSON / array
  // ─────────────────────────────────────────────
  imprimirJSON(): void {
    const datos = this.procesarListado(this.senshi);
    printJS({
      printable: datos,
      properties: ['id', 'nombre', 'civil', 'elemento', 'poder', 'estado', 'equipo'],
      type: 'json',
      header:
        '<h3 style="font-family:sans-serif;color:#993556">Sailor Senshi — Registro de guerreras</h3>',
      style: 'td, th { font-family: sans-serif; font-size: 13px; padding: 6px 10px; }',
      gridHeaderStyle:
        'background:#FBEAF0; color:#993556; font-weight:600; border:1px solid #ED93B1;',
      gridStyle: 'border: 1px solid #eee;',
    });
  }

  // ─────────────────────────────────────────────
  // 2. PRINT-JS — Imprimir sección HTML
  // ─────────────────────────────────────────────
  imprimirHTML(): void {
    printJS({
      printable: 'printable-section', // id del div en el template
      type: 'html',
      header:
        '<h3 style="font-family:sans-serif;color:#993556;margin-bottom:12px">☽ Sailor Senshi ☾</h3>',
      css: ['sailor-list.scss'], // Aplica estilos del componente
      scanStyles: false, // Desactivar para mejorar el rendimiento; se confía en los archivos CSS pasados
    });
  }

  // ─────────────────────────────────────────────
  // 3. PRINT-JS — Imprimir imagen directamente
  // ─────────────────────────────────────────────
  imprimirImagen(imageUrl: string, nombre: string): void {
    printJS({
      printable: imageUrl,
      type: 'image',
      header: `<p style="font-family:sans-serif;font-size:14px;color:#993556">${nombre}</p>`,
      imageStyle: 'max-width:100%; display:block; margin:auto;',
    });
  }

  // ─────────────────────────────────────────────
  // 4. JSPDF — Exportar tabla como PDF
  // ─────────────────────────────────────────────
  exportarPDF(): void {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const datos = this.procesarListado(this.senshi);

    // Título
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(153, 53, 86);
    doc.text('Sailor Senshi — Registro de guerreras', 14, 20);

    // Subtítulo / fecha
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(
      `Generado el ${new Date().toLocaleDateString('es-AR')} · Total: ${datos.length} guerreras`,
      14,
      27,
    );

    // Línea decorativa
    doc.setDrawColor(237, 147, 177);
    doc.setLineWidth(0.5);
    doc.line(14, 30, 283, 30);

    // Encabezado de tabla
    const headers = ['#', 'Senshi', 'Identidad Civil', 'Elemento', 'Poder', 'Estado', 'Equipo'];
    const colWidths = [10, 48, 45, 40, 20, 20, 25];
    let y = 40;
    let x = 14;

    doc.setFillColor(251, 234, 240);
    doc.rect(
      x,
      y - 6,
      colWidths.reduce((a, b) => a + b, 0),
      8,
      'F',
    );
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(153, 53, 86);
    headers.forEach((h, i) => {
      doc.text(h, x + 2, y);
      x += colWidths[i];
    });

    // Filas
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    datos.forEach((row, idx) => {
      if (idx % 2 === 0) {
        doc.setFillColor(252, 248, 250);
        doc.rect(
          14,
          y - 5,
          colWidths.reduce((a, b) => a + b, 0),
          7,
          'F',
        );
      }
      doc.setTextColor(40, 40, 40);
      x = 14;
      const valores = [
        row.id,
        row.nombre,
        row.civil,
        row.elemento,
        row.poder,
        row.estado,
        row.equipo,
      ];
      valores.forEach((val, i) => {
        doc.text(String(val), x + 2, y);
        x += colWidths[i];
      });
      y += 7;
    });

    // Pie
    doc.setFontSize(8);
    doc.setTextColor(180, 180, 180);
    doc.text('Moon Prism Power · Generado con jsPDF', 14, 200);

    doc.save('sailor-senshi.pdf');
  }

  // ─────────────────────────────────────────────
  // 5. HTML2CANVAS + JSPDF — Capturar HTML como imagen y exportar PDF
  // ─────────────────────────────────────────────
  /*async exportarPDFCanvas(): Promise<void> {
    const element = document.getElementById('printable-section');
    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png', 1.0);

    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();

    const imgW = pageW - 20;
    const imgH = (canvas.height * imgW) / canvas.width;

    let position = 20;
    let heightLeft = imgH;

    // Primera página
    doc.addImage(imgData, 'PNG', 10, position, imgW, imgH);
    heightLeft -= pageH;

    // Páginas adicionales
    while (heightLeft > 0) {
      doc.addPage();
      position = 0;
      doc.addImage(imgData, 'PNG', 10, position, imgW, imgH);
      heightLeft -= pageH;
    }

    doc.save('sailor-senshi-canvas.pdf');
  }*/

  // ─────────────────────────────────────────────
  // 6. ExcelJS — Exportar a Excel (.xlsx)
  // ─────────────────────────────────────────────
  async exportarExcel(): Promise<void> {
    const datos = this.procesarListado(this.senshi);

    const filas = datos.map((s) => ({
      ID: s.id,
      Senshi: s.nombre,
      identidadCivil: s.civil,
      Elemento: s.elemento,
      Poder: s.poder,
      Estado: s.estado,
      Equipo: s.equipo,
    }));

    // 1. Crear el Libro y la Hoja
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sailor Senshi');

    // 2. Definir Columnas
    // Aquí defines el encabezado y el ancho (width) directamente
    worksheet.columns = [
      { header: 'ID', key: 'ID', width: 10 },
      { header: 'Senshi', key: 'Senshi', width: 25 },
      { header: 'Identidad Civil', key: 'identidadCivil', width: 25 },
      { header: 'Elemento', key: 'Elemento', width: 15 },
      { header: 'Poder', key: 'Poder', width: 25 },
      { header: 'Estado', key: 'Estado', width: 15 },
      { header: 'Equipo', key: 'Equipo', width: 20 },
    ];

    // 3. Añadir las filas
    worksheet.addRows(filas);

    // 4. Generar el archivo y descargar usando file-saver
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(blob, 'sailor-senshi.xlsx');
  }
}
