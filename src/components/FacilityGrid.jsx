import React from 'react';
import labProjection from '../assets/lab-projection.jpg';
import labWorkstations from '../assets/lab-workstations.png';
import labSession from '../assets/lab-session.jpg';
import classroomSession from '../assets/classroom-session.jpg';
import esdmOverview from '../assets/esdm-overview.jpg';
import prototypingDemo from '../assets/prototyping-demo.jpg';
import esdmLab from '../assets/esdm-lab.jpg';
import ribbonCeremony from '../assets/ribbon-ceremony.png';

const COLUMN_ONE = [
  { src: ribbonCeremony, alt: 'Centre of Excellence physical ribbon cutting ceremony', position: '50% 35%' },
  { src: labProjection, alt: 'CAD modeling projection lab session', position: 'center' },
  { src: esdmLab, alt: 'ESDM Lab interactive training session', position: 'center' },
  { src: labWorkstations, alt: 'Centre of Excellence workstation bays', position: '50% 32%' },
  { src: prototypingDemo, alt: 'Hardware prototyping demonstration', position: '50% 45%' },
  { src: labSession, alt: 'Engineering design workstations in use', position: 'center' },
  { src: esdmOverview, alt: 'Centre of Excellence plenary briefing', position: 'center' },
  { src: classroomSession, alt: 'Technical training classroom cohort', position: 'center' },
];

const COLUMN_TWO = [
  { src: esdmOverview, alt: 'Centre of Excellence plenary briefing', position: 'center' },
  { src: classroomSession, alt: 'Technical training classroom cohort', position: 'center' },
  { src: prototypingDemo, alt: 'Hardware prototyping demonstration', position: '50% 45%' },
  { src: labSession, alt: 'Engineering design workstations in use', position: 'center' },
  { src: ribbonCeremony, alt: 'Centre of Excellence physical ribbon cutting ceremony', position: '50% 35%' },
  { src: labWorkstations, alt: 'Centre of Excellence workstation bays', position: '50% 32%' },
  { src: esdmLab, alt: 'ESDM Lab interactive training session', position: 'center' },
  { src: labProjection, alt: 'CAD modeling projection lab session', position: 'center' },
];

function GridColumn({ items, direction = 'up' }) {
  const trackItems = [...items, ...items];

  return (
    <div className="facility-col">
      <div className={`facility-track facility-track-${direction}`}>
        {trackItems.map((item, index) => (
          <figure className="facility-tile" key={`${item.alt}-${index}`}>
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              style={{ objectPosition: item.position }}
            />
          </figure>
        ))}
      </div>
    </div>
  );
}

/**
 * Left-anchored continuous dual-column facility photo grid that fades smoothly
 * toward the center stage and stays behind foreground ceremony elements.
 */
export default function FacilityGrid() {
  return (
    <div className="facility-grid-fade-x" aria-hidden="true">
      <div className="facility-grid-fade-y">
        <div className="facility-grid">
          <GridColumn items={COLUMN_ONE} direction="up" />
          <GridColumn items={COLUMN_TWO} direction="down" />
        </div>
      </div>
    </div>
  );
}
