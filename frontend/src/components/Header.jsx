import { useState, useEffect, Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getNavigation } from '../services/api';
import LanguageSwitcher from './LanguageSwitcher';
import './Header.css';

const HeaderContent = () => {
  const { t } = useTranslation();
  const [navigation, setNavigation] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    getNavigation()
      .then((response) => {
        setNavigation(response.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load navigation:', error);
        // 使用默认导航数据
        setNavigation([
          { id: 'home', path: '/sy' },
          { id: 'about', path: '/gywm', submenu: [
            { id: 'intro', path: '/gywm#smv_con_345_22' },
            { id: 'model', path: '/gywm#smv_con_346_17' },
            { id: 'org', path: '/gywm#smv_con_347_51' },
            { id: 'history', path: '/gywm#smv_con_428_54' }
          ]},
          { id: 'directions', path: '/cggl', submenu: [
            { id: 'research', path: '/cggl' }
          ]},
          { id: 'platform', path: '/jspt' },
          { id: 'center', path: '/zhzx', submenu: [
            { id: 'drug', path: '/zhzx#smv_con_253_41' },
            { id: 'plant', path: '/zhzx#smv_con_254_53' }
          ]},
          { id: 'news', path: '/qydt' },
          { id: 'recruit', path: '/shzp' }
        ]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <header className="header">{t('common.loading')}</header>;
  }

  const isActive = (path) => {
    if (path === '/sy' || path === '/') {
      return location.pathname === '/' || location.pathname === '/sy';
    }
    return location.pathname.startsWith(path);
  };

  // Map navigation IDs to translation keys
  const getNavLabel = (id) => {
    const navMap = {
      'home': 'nav.home',
      'about': 'nav.about',
      'directions': 'nav.directions',
      'platform': 'nav.platform',
      'center': 'nav.center',
      'news': 'nav.news',
      'recruit': 'nav.recruit',
    };
    return t(navMap[id] || id);
  };

  const getSubmenuLabel = (id) => {
    if (id.includes('intro')) return t('about.intro');
    if (id.includes('model')) return t('about.model');
    if (id.includes('org')) return t('about.org');
    if (id.includes('history')) return t('about.history');
    if (id.includes('drug')) return t('center.drugTarget');
    if (id.includes('plant')) return t('center.plantSynbio');
    if (id.includes('research')) return t('nav.directions');
    return id;
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <Link to="/sy" className="logo-link">
            <img 
              src="/images/58047374.png" 
              alt={t('home.title')}
              className="logo-image"
            />
          </Link>
        </div>
        <nav className="nav-section">
          <ul className="nav-list">
            {navigation.map((item) => (
              <li key={item.id} className={`nav-item ${isActive(item.path) ? 'current' : ''}`}>
                <div className="nav-item-wrapper">
                  <Link to={item.path} className="nav-link">
                    <span className="mw-iconfont"></span>
                    <span className="nav-link-text">{getNavLabel(item.id)}</span>
                  </Link>
                  <Link to={item.path} className="nav-link hover">
                    <span className="mw-iconfont"></span>
                    <span className="nav-link-text">{getNavLabel(item.id)}</span>
                  </Link>
                </div>
                {item.submenu && item.submenu.length > 0 && (
                  <ul className="subnav">
                    {item.submenu.map((subItem) => (
                      <li key={subItem.id} className="subnav-item">
                        <Link to={subItem.path} className="subnav-link">
                          <span className="mw-iconfont"></span>
                          <span className="w-link-txt">{getSubmenuLabel(subItem.id)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="language-section">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};

const Header = () => {
  return (
    <Suspense fallback={<header className="header">Loading...</header>}>
      <HeaderContent />
    </Suspense>
  );
};

export default Header;
