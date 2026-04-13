import SectionHeader from "../components/SectionHeader";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/portfolioData";

export default function Services() {
  return (
    <main className="section">
      <div className="container">
        <SectionHeader label="Services" title="What I Offer" />
        <div className="cards-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </main>
  );
}
