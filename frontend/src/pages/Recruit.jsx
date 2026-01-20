import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { getRecruitPage } from '../services/api';
import './Recruit.css';

const RecruitContent = () => {
  const { t } = useTranslation();
  const [recruitData, setRecruitData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecruitPage()
      .then((response) => {
        setRecruitData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load recruit page:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="recruit-loading">{t('common.loading')}</div>;
  }

  return (
    <div className="recruit-page">
      <section className="recruit-section">
        <div className="recruit-container">
          <h1 className="page-title">{t('nav.recruit')}</h1>
          <div className="recruit-content">
            <p>{t('recruit.description')}</p>
            <div className="recruit-list">
              <div className="recruit-item">
                <h3>{t('recruit.position1')}</h3>
                <p>{t('recruit.position1Desc')}</p>
              </div>
              <div className="recruit-item">
                <h3>{t('recruit.position2')}</h3>
                <p>{t('recruit.position2Desc')}</p>
              </div>
              <div className="recruit-item">
                <h3>{t('recruit.position3')}</h3>
                <p>{t('recruit.position3Desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Recruit = () => {
  return (
    <Suspense fallback={<div className="recruit-loading">Loading...</div>}>
      <RecruitContent />
    </Suspense>
  );
};

export default Recruit;
