import React from 'react';

const REPORTS = [
  {
    id: "INC-2025-HTB-SILENTIUM",
    titulo: "Informe Ejecutivo de Seguridad — Silentium",
    fecha: "2025-05-19",
    resumen: "Compromiso completo de servidor Linux vía CVE-2025-8110 (Gogs RCE). Escalada a root mediante abuso de symlinks e inyección de sshCommand malicioso.",
    archivo: "Silentium_NIST_Report.html",
  },
  {
    id: "FOR-2026-BDO-QR-001",
    titulo: "Recuperación de Código QR Dañado",
    fecha: "2026-05-14",
    resumen: "CTF BDO Panamá: reconstrucción forense de un QR dañado y recuperación del payload.",
    archivo: "ForenseQR_BDO_CTF.html",
  },
];

const Reportes = () => (
  <main className="section">
    <div className="wrap">
      <h1 className="sectionHead">Reportes</h1>
      <div className="cardsGrid">
        {REPORTS.map(report => (
          <a key={report.id} href={`/reportes/${report.archivo}`} className="tile">
            <span className="eyebrow">{report.id}</span>
            <h2 className="cardTitle">{report.titulo}</h2>
            <time dateTime={report.fecha}>{report.fecha}</time>
            <p>{report.resumen}</p>
          </a>
        ))}
      </div>
    </div>
  </main>
);

export default Reportes;
