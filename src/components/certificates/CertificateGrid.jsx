import certificatesData from "./certificatesData";
import CertificateCard from "./CertificateCard";

export default function CertificateGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-2">

      {certificatesData.certificates.map((certificate, index) => (

        <CertificateCard
          key={certificate.title}
          certificate={certificate}
          index={index}
        />

      ))}

    </div>
  );
}