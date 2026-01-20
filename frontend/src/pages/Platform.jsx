import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { getPlatformPage } from '../services/api';
import './Platform.css';

const PlatformContent = () => {
  const { t } = useTranslation();
  const [platformData, setPlatformData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPlatformPage()
      .then((response) => {
        setPlatformData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load platform page:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="platform-loading">{t('common.loading')}</div>;
  }

  return (
    <div className="platform-page">
      <section className="platform-section">
        <div className="platform-container">
          <h1 className="page-title">{t('nav.platform')}</h1>
          <div className="platform-content">
            <p>{t('platform.description')}</p>
            <div className="platform-list">
              <div className="platform-item">
                <h3>{t('platform.item1')}</h3>
                <p>{t('platform.item1Desc')}</p>
              </div>
              <div className="platform-item">
                <h3>{t('platform.item2')}</h3>
                <p>{t('platform.item2Desc')}</p>
              </div>
              <div className="platform-item">
                <h3>{t('platform.item3')}</h3>
                <p>{t('platform.item3Desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Platform = () => {
  return (
    <Suspense fallback={<div className="platform-loading">Loading...</div>}>
      <PlatformContent />
    </Suspense>
  );
};

export default Platform;
