import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { getCenterPage } from '../services/api';
import './Center.css';

const CenterContent = () => {
  const { t } = useTranslation();
  const [centerData, setCenterData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCenterPage()
      .then((response) => {
        setCenterData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load center page:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="center-loading">{t('common.loading')}</div>;
  }

  return (
    <div className="center-page">
      <section className="center-section">
        <div className="center-container">
          <h1 className="page-title">{t('nav.center')}</h1>
          
          {/* 药物靶标协同创新中心 */}
          <section id="smv_con_253_41" className="center-subsection">
            <h2 className="section-title">{t('center.drugTarget')}</h2>
            <div className="section-content">
              <p>{t('center.drugTargetDesc')}</p>
            </div>
          </section>

          {/* 植物合成生物学转化中心 */}
          <section id="smv_con_254_53" className="center-subsection">
            <h2 className="section-title">{t('center.plantSynbio')}</h2>
            <div className="section-content">
              <p>{t('center.plantSynbioDesc')}</p>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

const Center = () => {
  return (
    <Suspense fallback={<div className="center-loading">Loading...</div>}>
      <CenterContent />
    </Suspense>
  );
};

export default Center;
