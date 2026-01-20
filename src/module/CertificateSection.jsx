import React from "react";

export default function CertificateSection() {
  return (
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-12 gap-10 py-20">

      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
          Createx Certificate
        </p>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Your expertise will be confirmed
        </h2>
        <p className="text-gray-500 mb-6 max-w-md">
          We are accredited by international professional organizations and
          institutes:
        </p>

        <div className="flex items-center gap-6">
          <img
            src="src/assets/images/CertificateLogo1.png"
            alt="Del Mar Strategy"
            className="h-15 opacity-70"
          />
          <img
            src="src/assets/images/CertificateLogo2.png"
            alt="Sentinal Consulting"
            className="h-15 opacity-70"
          />
          <img
            src="src/assets/images/CertificateLogo3.png"
            alt="National"
            className="h-15 opacity-70"
          />
        </div>
      </div>

      <div className="flex mt-24">
        <img
          src="src/assets/images/Certificate.png"
          alt="Certificate example"
          className="w-[705px]  rounded-xl "
        />
      </div>
    </div>
  );
}
