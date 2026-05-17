import { Icon } from '@iconify/react';
import fireIcon from '@iconify/icons-mdi/fire-alert';

const LocationMarker = () => {
  return (
    <div className="location-marker">
      <Icon icon={fireIcon} className="location-icon" />
    </div>
  );
};

export default LocationMarker;