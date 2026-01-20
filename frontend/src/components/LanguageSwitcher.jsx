import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.css';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  const currentLanguage = i18n.language === 'zh' ? '简体中文' : 'English';

  return (
    <div className="language-switcher" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <div className="w-language">
        <div className="w-language-inner">
          <span className="w-language-pic mw-iconfont">🌐</span>
          <span className="w-language-txt">
            <a className="w-language-val-link" href="javascript:void(0)">
              {currentLanguage}
            </a>
          </span>
        </div>
        <ul className={`w-language-dropdown ${isOpen ? 'show' : ''}`}>
          <li className="w-language-dropdown-item">
            <a 
              className={`w-language-link ${i18n.language === 'zh' ? 'active' : ''}`}
              href="javascript:void(0)"
              onClick={() => changeLanguage('zh')}
            >
              简体中文
            </a>
          </li>
          <li className="w-language-dropdown-item">
            <a 
              className={`w-language-link ${i18n.language === 'en' ? 'active' : ''}`}
              href="javascript:void(0)"
              onClick={() => changeLanguage('en')}
            >
              English
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LanguageSwitcher;
