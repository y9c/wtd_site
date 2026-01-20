import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getDirectionsPage } from '../services/api';
import './Directions.css';

const DirectionsContent = () => {
  const { t } = useTranslation();
  const [directionsData, setDirectionsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDirectionsPage()
      .then((response) => {
        setDirectionsData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load directions page:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="directions-loading">{t('common.loading')}</div>;
  }

  const teams = directionsData?.teams || [];

  return (
    <div className="directions-page">
      <div className="breadcrumb-container">
        <div className="breadcrumb-inner">
          <span className="breadcrumb-item">
            <Link to="/sy">{t('nav.home')}</Link>
          </span>
          <span className="breadcrumb-separator">&gt;</span>
          <span className="breadcrumb-item current">{t('nav.directions')}</span>
        </div>
      </div>

      <section className="directions-section">
        <div className="directions-container">
          <div className="directions-content">
            <div className="teams-list">
              {teams.map((team) => (
                <div key={team.id} className="team-item">
                  <h3 className="team-name">{team.name}</h3>
                  <div className="team-details">
                    <div className="team-leader-info">
                      <span className="leader-label">带头人：</span>
                      <span className="leader-name">{team.leader}</span>
                      <span className="leader-title">{team.leaderTitle}</span>
                    </div>
                    <div className="team-description">
                      {team.description}
                    </div>
                    <div className="team-date">
                      {team.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Directions = () => {
  return (
    <Suspense fallback={<div className="directions-loading">Loading...</div>}>
      <DirectionsContent />
    </Suspense>
  );
};

export default Directions;
