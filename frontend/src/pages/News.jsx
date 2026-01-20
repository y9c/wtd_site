import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getNewsPage } from '../services/api';
import './News.css';

const NewsContent = () => {
  const { t } = useTranslation();
  const [newsData, setNewsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNewsPage()
      .then((response) => {
        setNewsData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load news page:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="news-loading">{t('common.loading')}</div>;
  }

  const newsList = newsData?.news || [
    {
      id: 1,
      title: t('home.progressTitle'),
      date: t('home.progressDate'),
      views: t('home.progressViews'),
      link: '/newsinfo/8478584'
    }
  ];

  return (
    <div className="news-page">
      <section className="news-section">
        <div className="news-container">
          <h1 className="page-title">
            <span className="title-chinese">{t('home.news')}</span>
            <span className="title-english">{t('home.newsEn')}</span>
          </h1>
          <div className="news-list">
            {newsList.map((item) => (
              <article key={item.id} className="news-item">
                <Link to={item.link || '#'} className="news-link">
                  <div className="news-image-wrapper">
                    <img 
                      src="/images/58324932.png" 
                      alt={item.title}
                      className="news-image"
                    />
                  </div>
                  <div className="news-content">
                    <h3 className="news-title">{item.title}</h3>
                    <div className="news-meta">
                      <span className="news-date">{item.date}</span>
                      <span className="news-views">{item.views}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const News = () => {
  return (
    <Suspense fallback={<div className="news-loading">Loading...</div>}>
      <NewsContent />
    </Suspense>
  );
};

export default News;
