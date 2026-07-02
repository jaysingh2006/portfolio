export default function Certificates() {
  return (
    <section
      id="certificates"
      className="min-h-screen bg-[#0B1120] text-white py-16 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-[#38BDF8] mb-12">
          My Certificates
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* AWS Cloud Practitioner */}
          <div className="bg-[#111827] border border-gray-700 rounded-2xl p-8 hover:border-[#FF9900] transition shadow-xl">

            <div className="text-6xl text-center mb-5">
              ☁️
            </div>

            <h3 className="text-2xl font-bold text-[#FF9900] text-center">
              AWS Cloud Practitioner Essentials
            </h3>

            <p className="text-gray-400 mt-4 text-center">
              Completed AWS Cloud Practitioner Essentials covering AWS Cloud,
              EC2, S3, IAM, VPC, Billing, Security and core cloud concepts.
            </p>

            <div className="flex justify-center gap-4 mt-8">

              <a
                href="/certificates/aws-cloud-practitioner.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#38BDF8] text-black px-5 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition"
              >
                📄 View
              </a>

              <a
                href="/certificates/aws-cloud-practitioner.pdf"
                download
                className="bg-[#FF9900] text-black px-5 py-3 rounded-lg font-semibold hover:bg-orange-400 transition"
              >
                ⬇ Download
              </a>

            </div>

          </div>

          {/* CDTS Certificate */}
          <div className="bg-[#111827] border border-gray-700 rounded-2xl p-8 hover:border-[#FF9900] transition shadow-xl">

            <div className="text-6xl text-center mb-5">
              🎓
            </div>

            <h3 className="text-2xl font-bold text-[#FF9900] text-center">
              CDTS AWS Training Certificate
            </h3>

            <p className="text-gray-400 mt-4 text-center">
              Successfully completed AWS Cloud & DevOps Training conducted by
              CDTS as part of the College Summer Internship Programme.
            </p>

            <div className="flex justify-center gap-4 mt-8">

              <a
                href="/certificates/cdts-aws-training.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#38BDF8] text-black px-5 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition"
              >
                📄 View
              </a>

              <a
                href="/certificates/cdts-aws-training.pdf"
                download
                className="bg-[#FF9900] text-black px-5 py-3 rounded-lg font-semibold hover:bg-orange-400 transition"
              >
                ⬇ Download
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}