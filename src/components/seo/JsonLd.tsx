export function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Luiza Marlene Oliveira Dias",
    alternateName: ["Luiza Marlene", "Tuiza"],
    url: "https://tuiza.dev/luiza",
    image: "https://tuiza.dev/og-image.png",
    jobTitle: "Founder & Software Engineer",
    description:
      "Founder da Tuiza Studio. Desenvolvedora especializada em React Native, Android, Web e produtos com IA. Baseada em Belém, Pará, Brasil.",
    email: "luiza8.marlene@gmail.com",
    sameAs: [
      "https://www.linkedin.com/in/luizamarlene",
      "https://github.com/tuiza",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Belém",
      addressRegion: "Pará",
      addressCountry: "BR",
    },
    knowsAbout: [
      "React Native",
      "Android Development",
      "TypeScript",
      "Fintech Mobile Apps",
      "Digital Accessibility",
      "WCAG",
      "Offline First Architecture",
      "Software Quality",
      "Artificial Intelligence",
      "AI Agents",
      "Node.js",
      "React",
    ],
    knowsLanguage: ["pt-BR", "en", "es"],
    alumniOf: [
      { "@type": "EducationalOrganization", name: "Universidade Federal do Pará" },
      { "@type": "EducationalOrganization", name: "CENES Pós-Graduação" },
      { "@type": "EducationalOrganization", name: "Faculdade VINCIT" },
    ],
    founder: {
      "@type": "Organization",
      name: "Tuiza Studio",
      url: "https://tuiza.dev/studio",
    },
  };

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Tuiza Studio",
    url: "https://tuiza.dev/studio",
    logo: "https://tuiza.dev/logo.png",
    description:
      "Estúdio independente de desenvolvimento de software especializado em apps mobile, produtos web e soluções com IA.",
    founder: {
      "@type": "Person",
      name: "Luiza Marlene Oliveira Dias",
      url: "https://tuiza.dev/luiza",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Belém",
      addressRegion: "Pará",
      addressCountry: "BR",
    },
    sameAs: [
      "https://www.linkedin.com/in/luizamarlene",
      "https://github.com/tuiza",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
      />
    </>
  );
}
