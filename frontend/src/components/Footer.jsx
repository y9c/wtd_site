import { useState, useEffect, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { getFooter } from '../services/api';
import './Footer.css';

const FooterContent = () => {
  const { t } = useTranslation();
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFooter()
      .then((response) => {
        setFooterData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load footer:', error);
        setLoading(false);
      });
  }, []);

  if (loading || !footerData) {
    return <footer className="footer">{t('common.loading')}</footer>;
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-logo-section">
            <img 
              src="/images/58058755.png" 
              alt={t('footer.copyright')}
              className="footer-logo"
            />
          </div>
          <div className="footer-section">
            <h3>{t('footer.copyright')}</h3>
            <p><strong>{t('contact.address')}</strong> {t('footer.address')}</p>
            <p><strong>{t('contact.email')}</strong> {footerData.email}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t('footer.poweredBy')}</p>
          <p>{t('footer.ipv6')}</p>
          <p>{t('footer.wanwang')}</p>
        </div>
      </div>
    </footer>
  );
};

const Footer = () => {
  return (
    <Suspense fallback={<footer className="footer">Loading...</footer>}>
      <FooterContent />
    </Suspense>
  );
};

export default Footer;
