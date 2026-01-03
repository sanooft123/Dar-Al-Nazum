import React from "react";
import { useParams } from "react-router-dom";

import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import { Check } from "lucide-react";
import FooterMain from "../components/FooterMain";

const serviceDetails = {
  "audit-assurance": {
    title: "Audit and Assurance",
    subTitle: "Delivering Integrity, Insight, and Independent Assurance",
    description: `At Dar Alnuzum, audit is more than
                a statutory requirement — it is a
                strategic process that enhances
                credibility, transparency, and stakeholder confidence.
                Since our establishment in 1994, we
                have been recognized for providing
                reliable, independent, and quality-driven audit services across
                diverse industries in the UAE.
                Our partner-led approach ensures
                that every audit engagement
                receives the highest level of professional attention, guided by International Standards on Auditing (ISA)
                and compliant with International
                Financial Reporting Standards
                (IFRS).
                We combine deep technical expertise with a risk-based methodology
                to ensure that our audits focus on
                the matters that truly impact financial accuracy and business performance`,
    core : "Our Core Audit Services",
    features: [
      {
        title: "Statutory Audit",
        description: "Independent audits of financial statements prepared under IFRS and UAE regulations.",
      },
      {
        title: "Internal Audit",
        description: "Assessment of internal control systems, governance frameworks, and operational efficiencies.",
      },
      {
        title: "Limited Reviews",
        description: "Targeted reviews to provide moderate assurance where a full audit is not required.",
      },
      {
        title: "Agreed-Upon Procedures (AUP)",
        description: "Tailored engagements focused on specific areas identified by management or stakeholders.",
      },
      {
        title: "Forensic and Investigative Audits",
        description: "Examination of financial irregularities, fraud detection, and litigation support.",
      },
      {
        title: "Compliance Audits",
        description: "Ensuring conformity with Free Zone, AML, and sector-specific regulatory requirements.",
      },
    ],
  },
  advisory: {
    title: "Advisory",
    subTitle: "Strategic Guidance - Sustainable Growth",
    description: `In an ever-changing business environment, organizations need
                  more than compliance — they
                  need insight.
                  Our Advisory Services empower
                  decision-makers to act with clarity,
                  supported by reliable analysis,
                  practical solutions, and strategic
                  foresight.
                  At Dar Alnuzum, we provide a comprehensive suite of advisory
                  services designed to address financial, operational, and organizational challenges.
                  Our experienced consultants combine analytical expertise with
                  industry-specific knowledge to
                  help businesses make informed
                  decisions that create long-term
                  value.`,
    core : "Our Core Advisory Services",
    features: [
      {
        title: "Financial Advisory",
        description: "Helping organizations optimize financial structures and enhance capital efficiency.",
      },
      {
        title: "Business Valuation",
        description: "Determining fair value for acquisitions, ownership transitions, or dispute resolutions.",
      },
      {
        title: "Feasibility Studies & Project Reports",
        description: "Evaluating new ventures and investment opportunities through detailed financial modeling.",
      },
      {
        title: "Due Diligence",
        description: "Providing objective evaluation and verification for mergers, acquisitions, or partnerships.",
      },
      {
        title: "Business Restructuring & Recovery",
        description: "Guiding organizations through financial turnaround and operational improvement",
      },
      {
        title: "Litigation Support & Expert Witness Services",
        description: "Offering objective analysis and professional opinion in legal and financial disputes.",
      },
    ],
  },

  tax: {
    title: "Tax",
    subTitle: "Navigating Complexity with Clarity and Confidence.",
    description: `The UAE’s evolving tax framework
                  demands expertise, precision, and
                  proactive compliance.
                  Our Tax Services are designed to
                  help businesses meet their regulatory obligations while optimizing
                  tax efficiency and minimizing
                  risks.
                  As registered Federal Tax Authority (FTA) Agents, our professionals
                  combine local experience with
                  up-to-date technical knowledge
                  of Corporate Tax, Value Added Tax
                  (VAT), and Excise Tax regulations.
                  We guide businesses across all
                  sectors through registration,
                  implementation, filing, and advisory processes with accuracy and
                  accountability.`,
    core : "Our Core Tax Services",
    features: [
      {
        title: "Corporate Tax",
        description: "Implementation, compliance, and advisory for UAE’s corporate tax regime.",
      },
      {
        title: "VAT Compliance and Advisory",
        description: "Registration, return filing, and VAT audit support for businesses of all sizes",
      },
      {
        title: "Excise Tax",
        description: "Advisory and compliance for businesses dealing in excisable goods.",
      },
      {
        title: "FTA Representation",
        description: "Handling communications, clarifications, and audit responses with the Federal Tax Authority.",
      },
      {
        title: "Tax Planning & Structuring",
        description: "Designing efficient tax structures for business operations and expansion.",
      },
      {
        title: "Economic Substance Regulations (ESR)",
        description: "Compliance reviews, reporting assistance, and gap analysis.",
      },
      {
        title: "Transfer Pricing Support",
        description: "Guidance on intercompany transactions and documentation in line with OECD principles",
      },
    ],
  },

  "accounting-book-keeping": {
    title: "Accounting & Book keeping",
    subTitle: "Accurate records - Clear insights",
    description: ``,
    core : "",
    features: [
      {
        title: "Day-to-day bookkeeping and ledger maintenance",
        description: "",
      },
      {
        title: "Periodic management accounts and financial reporting",
        description: "",
      },
      {
        title: "Support in preparing IFRS-compliant financial statements",
        description: "",
      },
      {
        title: "Setup and review of accounting systems",
        description: "",
      },
    ],
  },

  "management-hr": {
    title: "Management & HR Consultancy",
    subTitle: "Stronger structures - Stronger teams",
    description: ``,
    core : "",
    features: [
      {
        title: "Organizational structure and process review",
        description: "",
      },
      {
        title: "Development of finance, operational, and HR policies",
        description: "",
      },
      {
        title: "Role clarity and performance management frameworks HR advisory on recruitment, retention, and development",
        description: "",
      },
    ],
  },

  cfo: {
    title: "CFO Services",
    subTitle: "Strategic finance, on demand",
    description: ``,
    core : "",
    features: [
      {
        title: "Budgeting, forecasting, and cash flow management",
        description: "",
      },
      {
        title: "Performance dashboards and management reporting",
        description: "",
      },
      {
        title: "Support with banking, funding, and stakeholder discussions",
        description: "",
      },
      {
        title: "Financial guidance for growth, restructuring, or expansion",
        description: "",
      },
    ],
  },
  "business-plans-reports": {
    title: "Business Plans & Feasibility Reports",
    subTitle: "From concept to bankable project",
    description: ``,
    core : "",
    features: [
      {
        title: "Business plans for new ventures and existing businesses",
        description: "",
      },
      {
        title: "Feasibility studies for new projects, expansions, or investments",
        description: "",
      },
      {
        title: "Market, financial, and risk analysis for decision-making",
        description: "",
      },
      {
        title: "Bank- and investor-ready documentation for funding or approvals",
        description: "",
      },
    ],
  },

};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = serviceDetails[slug];

  if (!service) {
    return <div className="p-10 text-center">Service not found</div>;
  }

  return (
    <div className="font-bahn">
      <div className="bg-[#78081C] text-white">
        <TopBar />
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 pt-40 pb-20">
          <h1 className="text-4xl md:text-5xl font-bold">
            {service.title}
          </h1>
          <h3 className="font-bold mt-5">{service.subTitle}</h3>
        </div>
      </div>

      <div className="w-full mx-auto px-6 md:px-40 py-16">
        <p className="text-lg text-gray-700 leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="w-full mx-auto px-6 md:px-40">
        <h3 className="text-xl font-bold text-gray-700 leading-relaxed">
          {service.core}
        </h3>
      </div>

      <div className="w-full mx-auto px-6 md:px-40 py-16 grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-6">
        {service.features?.map((item, index) => (
          <div key={index} className="flex items-start gap-4 group">
            {/* ICON */}
            <div
              className="p-1 mt-1 rounded-full bg-red-100 text-red-600 
                        group-hover:bg-red-600 group-hover:text-white transition-colors"
            >
              <Check size={16} strokeWidth={3} />
            </div>

            {/* TEXT */}
            <div>
              <h2 className="font-bold text-slate-800 text-sm md:text-base">
                {item.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>


      <FooterMain/>
    </div>
  );
};

export default ServiceDetail;
