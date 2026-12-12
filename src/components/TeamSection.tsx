import { TEAM_MEMBERS } from '../data/templateData';
import { useWowReveal } from '../hooks/useWowReveal';
import { TeamCard } from './TeamCard';

export function TeamSection() {
  const headingReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.1s',
  });

  return (
    <section className="team-editorial">
      <div className="container">
        <div
          ref={headingReveal.ref}
          className={`about-editorial-header wow ${headingReveal.className}`}
          style={headingReveal.style}
        >
          <h2 className="about-editorial-title">
            Customer <span className="text-primary">Support</span>
            <br />
            Center
          </h2>

          <div className="about-editorial-side">
            <p className="about-editorial-micro">
              Dedicated Import
              <br />
              Specialists Guiding
              <br />
              Every Shipment
            </p>
          </div>
        </div>

        <div className="row g-4">
          {TEAM_MEMBERS.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
