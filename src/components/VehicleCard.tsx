import { Link } from 'react-router-dom';
import { Vehicle } from '../types';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div className="vehicle-editorial-card">
      <div className="vehicle-editorial-top">
        <span className="vehicle-editorial-tag">
          {vehicle.year} • {vehicle.gearbox}
        </span>
        <span className="vehicle-editorial-rating">
          <i className="fas fa-star text-primary me-1"></i>
          {vehicle.rating}
        </span>
      </div>

      <div className="vehicle-editorial-stage">
        <img src={vehicle.image} alt={vehicle.name} className="vehicle-editorial-img" />
      </div>

      <div className="vehicle-editorial-body">
        <div className="d-flex align-items-baseline justify-content-between gap-2 mb-3">
          <h4 className="vehicle-editorial-name mb-0">{vehicle.name}</h4>
          <span className="vehicle-editorial-price">{vehicle.pricePerDay}</span>
        </div>

        <div className="vehicle-editorial-specs mb-4">
          <span>
            <i className="fa fa-users me-1"></i>
            {vehicle.seats}
          </span>
          <span>
            <i className="fa fa-cogs me-1"></i>
            {vehicle.transmissionType}
          </span>
          <span>
            <i className="fa fa-gas-pump me-1"></i>
            {vehicle.fuel}
          </span>
          <span>
            <i className="fa fa-road me-1"></i>
            {vehicle.mileage}
          </span>
        </div>

        <div className="hero-cta-group w-100">
          <Link to="/contact" className="hero-cta-pill flex-grow-1 text-center">
            Request Import
          </Link>
          <Link
            to="/contact"
            className="hero-cta-circle flex-shrink-0"
            aria-label={`Request import for ${vehicle.name}`}
          >
            <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
