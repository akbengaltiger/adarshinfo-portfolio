const siteUrl = "https://www.adarshinfo.in";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "DeskRakshak",
        url: siteUrl,
        description:
          "DeskRakshak provides business IT support, desktop and laptop troubleshooting, network management, cybersecurity, data backup and IT AMC services in Thane, Mumbai and Navi Mumbai.",
        email: "support.deskrakshak@gmail.com",
        telephone: "+91-77000-82302",
        areaServed: [
          { "@type": "City", name: "Thane" },
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Navi Mumbai" }
        ],
        knowsAbout: [
          "Business IT support",
          "Desktop and laptop troubleshooting",
          "Network management",
          "Cybersecurity",
          "IT annual maintenance contracts",
          "Server management",
          "Data backup solutions"
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "DeskRakshak",
        alternateName: "DeskRakshak - Your Business IT, Protected.",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-IN"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
