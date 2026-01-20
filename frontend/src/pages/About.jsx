import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { getAboutPage } from '../services/api';
import './About.css';

const AboutContent = () => {
  const { t } = useTranslation();
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAboutPage()
      .then((response) => {
        setAboutData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load about page:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="about-loading">{t('common.loading')}</div>;
  }

  return (
    <div className="about-page">
      {/* 研究院简介 Section */}
      <section id="smv_con_345_22" className="about-section">
        <div className="about-container">
          <h2 className="section-title">{t('about.intro')}</h2>
          <div className="section-content">
            <div className="about-image-wrapper">
              <img 
                src="/images/58053663.png" 
                alt={t('about.intro')}
                className="about-image"
              />
            </div>
            <p>{t('about.introContent')}</p>
          </div>
        </div>
      </section>

      {/* 建设模式 Section */}
      <section id="smv_con_346_17" className="about-section">
        <div className="about-container">
          <h2 className="section-title">{t('about.model')}</h2>
          <div className="section-content">
            <p>{t('about.modelContent')}</p>
          </div>
        </div>
      </section>

      {/* 组织机制 Section */}
      <section id="smv_con_347_51" className="about-section">
        <div className="about-container">
          <h2 className="section-title">{t('about.org')}</h2>
          <div className="section-content">
            <p>{t('about.orgContent')}</p>
          </div>
        </div>
      </section>

      {/* 大事记 Section */}
      <section id="smv_con_428_54" className="about-section">
        <div className="about-container">
          <h2 className="section-title">{t('about.history')}</h2>
          <div className="section-content">
            <p>{t('about.historyContent')}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const About = () => {
  return (
    <Suspense fallback={<div className="about-loading">Loading...</div>}>
      <AboutContent />
    </Suspense>
  );
};

export default About;
