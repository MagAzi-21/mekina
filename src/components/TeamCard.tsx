import { Link } from 'react-router-dom';
import { useWowReveal } from '../hooks/useWowReveal';
import { TeamMember } from '../types';

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  const reveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: member.delay,
  });

  return (
    <div
      ref={reveal.ref}
      className={`col-md-6 wow ${reveal.className}`}
      style={reveal.style}
    >
      <div className="team-editorial-card">
        <div className="team-editorial-img-wrap">
          <img src={member.image} className="team-editorial-img" alt={member.name} />
        </div>
        <div className="team-editorial-body">
          <div>
            <span className="vehicle-editorial-tag d-block mb-1">Import Support</span>
            <h4 className="team-editorial-name">{member.name}</h4>
            <p className="team-editorial-role mb-0">{member.role}</p>
          </div>
          <Link
            to="/contact"
            className="hero-cta-circle flex-shrink-0"
            aria-label={`Contact ${member.name}`}
          >
            <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
