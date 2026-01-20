import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { getHomePage } from '../services/api';
import './Home.css';

const HomeContent = () => {
  const { t } = useTranslation();
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHomePage()
      .then((response) => {
        setHomeData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load home page:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="home-loading">{t('common.loading')}</div>;
  }

  return (
    <div className="home-page">
      {/* Hero/Banner Section with background image */}
      <section 
        className="hero-section"
        style={{ 
          backgroundColor: 'rgb(39, 78, 19)',
          backgroundImage: 'url(/images/58324932.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-container">
          <h1 className="hero-title">{t('home.title')}</h1>
          <p className="hero-subtitle">{t('home.subtitle')}</p>
        </div>
      </section>

      {/* Description Section */}
      <section className="description-section">
        <div className="description-container">
          <p className="description-text">{t('home.description')}</p>
        </div>
      </section>

      {/* Research Areas Section with images */}
      <section className="research-areas-section">
        <div className="research-areas-container">
          <h2 className="section-title">
            <span className="title-chinese">{t('home.researchDirection')}</span>
            <span className="title-english">{t('home.researchDirectionEn')}</span>
          </h2>
          <div className="research-areas-grid">
            <div className="research-area-card">
              <div className="area-image-wrapper">
                <img 
                  src="/images/58492715.png" 
                  alt={t('home.researchAreas.targeting')}
                  className="area-image"
                />
              </div>
              <h3 className="area-title">{t('home.researchAreas.targeting')}</h3>
            </div>
            <div className="research-area-card">
              <div className="area-image-wrapper">
                <img 
                  src="/images/58492738.png" 
                  alt={t('home.researchAreas.animal')}
                  className="area-image"
                />
              </div>
              <h3 className="area-title">{t('home.researchAreas.animal')}</h3>
            </div>
            <div className="research-area-card">
              <div className="area-image-wrapper">
                <img 
                  src="/images/58492739.png" 
                  alt={t('home.researchAreas.immune')}
                  className="area-image"
                />
              </div>
              <h3 className="area-title">{t('home.researchAreas.immune')}</h3>
            </div>
            <div className="research-area-card">
              <div className="area-image-wrapper">
                <img 
                  src="/images/58492740.png" 
                  alt={t('home.researchAreas.plant')}
                  className="area-image"
                />
              </div>
              <h3 className="area-title">{t('home.researchAreas.plant')}</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Research Progress Section */}
      <section className="progress-section">
        <div className="progress-container">
          <h2 className="progress-title">{t('home.progress')}</h2>
          <div className="progress-item">
            <h3 className="progress-item-title">{t('home.progressTitle')}</h3>
            <div className="progress-meta">
              <span className="progress-views">{t('home.progressViews')}</span>
              <span className="progress-date">{t('home.progressDate')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="news-section">
        <div className="news-container">
          <h2 className="section-title">
            <span className="title-chinese">{t('home.news')}</span>
            <span className="title-english">{t('home.newsEn')}</span>
          </h2>
          <div className="news-list">
            <article className="news-item">
              <h3 className="news-title">{t('home.progressTitle')}</h3>
              <div className="news-meta">
                <span className="news-views">{t('home.progressViews')}</span>
                <span className="news-date">{t('home.progressDate')}</span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

const Home = () => {
  return (
    <Suspense fallback={<div className="home-loading">Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
};

export default Home;
