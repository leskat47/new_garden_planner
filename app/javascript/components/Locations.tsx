import React from 'react';
import { connect } from 'react-redux';
import PlantTable from './plantings/PlantTable';
import type { Location, RootState } from '../types/models';

interface LocationsProps {
  locationList?: Record<string, Location>;
  locationIds?: Array<string | number>;
}

function Locations({
  locationList,
  locationIds,
}: LocationsProps): React.ReactElement {
  return (
    <div>
      {locationIds &&
        locationList &&
        locationIds.map((id, i) => {
          const location = locationList[String(id)];
          if (!location) return null;
          return (
            <div key={String(id) || i}>
              <h3>{location.name}</h3>
              <PlantTable
                plantingIds={location.plantings}
                locationId={String(id)}
              />
            </div>
          );
        })}
    </div>
  );
}

function mapStateToProps(state: RootState) {
  return {
    locationList: state.garden.locations,
  };
}

export default connect(mapStateToProps)(Locations);
