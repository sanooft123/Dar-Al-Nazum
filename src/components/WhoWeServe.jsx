import React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const WhoWeServe = () => {
  const sections = [
    {
      title: "Real Estate, Property Management & Developers",
      desc: `As the UAE continues its transition toward a diversified and sustainable economy, the building, construction, and real estate sector remains a key contributor to economic growth and investment. We work closely with real estate developers, property management companies, contractors, brokerage firms, and individual landlords, supporting them across the full lifecycle of projects and assets. Our practical understanding of sector-specific challenges enables us to assist clients with financial reporting, governance, VAT and Corporate Tax compliance, and regulatory requirements, helping them protect value and achieve sustainable growth in an increasingly regulated market.
      `,
    },
    {
      title: "Engineering Consultants & Architects",
      desc: `We support engineering consultants and architectural firms operating in a contract-driven and technically complex environment. With continued investment in infrastructure and development across the UAE, accurate revenue recognition, cost control, and regulatory compliance have become increasingly important. Our professionals assist clients in meeting statutory obligations under UAE Companies Law, VAT regulations, and Corporate Tax requirements, while strengthening financial transparency and operational discipline.`,
    },
    {
      title: "Construction & Contracting",
      desc: `We work with construction and contracting companies across civil, MEP, and fit-out sectors, supporting businesses that operate under tight margins and complex project structures. The current market places greater emphasis on financial discipline, cash flow management, and regulatory compliance. Our professionals assist contractors with project accounting, VAT on progress billing, Corporate Tax compliance, and audit readiness, helping them manage risk and maintain financial stability.`,
    },
    {
      title: "Brokerage Firms & Individual Landlords",
      desc: `We have extensive experience advising real estate brokerage firms and individual landlords on commission-based income, rental activities, and regulatory obligations. With increasing scrutiny from tax authorities and regulators, proper classification of income and compliance with VAT and Corporate Tax laws is essential. Our professionals support clients in maintaining accurate records, meeting statutory requirements, and managing tax exposure effectively.`,
    },
    {
      title: "Consumer and Retail",
      desc: `In today’s technology-driven environment, consumers are more informed, selective, and value-conscious than ever before. They demand transparency in product quality, ethical standards, and environmental impact, while expecting speed, convenience, and consistency. We support consumer and retail businesses by strengthening financial reporting, governance, and operational efficiency, while ensuring compliance with UAE Companies Law, VAT regulations, and Corporate Tax requirements in an increasingly competitive and fast-evolving market.`,
    },
    {
      title: "Trading, Hardware & Building Materials",
      desc: `We serve trading companies dealing in hardware, building materials, and related products, where high transaction volumes and fluctuating margins require strong financial controls. Our professionals assist clients in managing VAT on imports and local supplies, inventory controls, and Corporate Tax compliance, helping businesses maintain regulatory compliance while improving financial performance and operational resilience.`,
    },
    {
      title: "FMCG & Brand Distribution",
      desc: `We work with FMCG companies and brand distributors operating complex distribution networks. These businesses face constant pressure on pricing, working capital, and compliance. Our professionals assist clients in ensuring accurate VAT treatment, robust financial reporting, and adherence to Corporate Tax and Companies Law requirements, enabling them to operate efficiently and sustain long-term growth.`,
    },
    {
      title: "Advertising & Marketing",
      desc: `We support advertising and marketing agencies providing creative, digital, and media services in both local and cross-border markets. As service-based models and international transactions increase, accurate revenue recognition and VAT compliance have become critical. Our professionals assist clients in managing regulatory obligations, Corporate Tax compliance, and financial reporting, while supporting business scalability in a rapidly evolving sector.`,
    },
    {
      title: "Non-Profit Organizations & Charity Associations",
      desc: `We assist non-profit organizations and charity associations in maintaining transparent financial reporting and strong governance. With increased regulatory oversight in the UAE, compliance with applicable regulations, tax provisions, and reporting requirements is essential. Our professionals support these organizations in meeting statutory obligations while maintaining accountability and public trust.`,
    },
    {
      title: "Shipping, Logistics & Freight Forwarding",
      desc: `We work with shipping, logistics, and freight forwarding companies operating across domestic and international markets. These businesses face complex customs procedures and VAT treatments arising from imports, exports, and cross-border services. Our professionals support clients in managing customs-related accounting, VAT compliance, and regulatory reporting, helping them simplify operations, reduce compliance risks, and operate efficiently within the UAE’s regulatory framework.`,
    },
    {
      title: "Investment & Holding Companies",
      desc: `We advise investment and holding companies on corporate structuring, financial reporting, and compliance matters. With the introduction of UAE Corporate Tax, these entities are subject to increased regulatory focus. Our professionals assist clients in ensuring compliance with UAE Companies Law and Corporate Tax regulations, supporting sound governance, risk management, and long-term sustainability.`,
    },
    {
      title: "Hospitality",
      desc: `We support hotels, restaurants, cafés, and food service businesses operating in a highly competitive and service-driven environment. Our professionals assist hospitality clients with VAT compliance, revenue controls, cost management, and Corporate Tax obligations, helping businesses maintain profitability while meeting regulatory and operational requirements.`,
    },
    {
      title: "Clinics & Healthcare",
      desc: `We work with clinics and healthcare providers operating under strict regulatory and compliance frameworks. The sector involves specific VAT treatments and heightened governance requirements. Our professionals assist clients in meeting UAE tax laws, financial reporting standards, and regulatory obligations, supporting sustainable operations and financial transparency in the healthcare sector.`,
    },
  ];

  return (
    <section className="py-20 px-4  lg:px-24 bg-white relative z-20">
      
      {/* Heading */}
      <div className="max-w-4xl  mb-14">
        <p className="text-[#78081C] font-bold uppercase tracking-widest text-sm">
          Who We Serve
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 leading-snug">
          We Match Our Clients with an Experienced Consultant
        </h2>
      </div>

      {/* 3 Column Grid */}
      <div className="grid md:grid-cols-3 gap-12 ">

        {sections.map((section, index) => (
          <div key={index}>

            {/* Box with title + icon */}
            <div className="border border-gray-300 rounded-xl py-4 px-6 flex justify-between items-center hover:shadow-lg transition">
              <span className="text-lg font-semibold text-slate-900">
                {section.title}
              </span>

            </div>

            {/* Description */}
            <p className="text-slate-600 text-sm leading-relaxed mt-4">
              {section.desc}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
};

export default WhoWeServe;
