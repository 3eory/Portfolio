import React, { useEffect } from 'react';
import type { ResumeSection } from '../types/game';
import { resumeData } from '../data/resumeData';
import type { ContentItem } from '../data/resumeData';
import './Modal.css';

interface ModalProps {
  section: ResumeSection;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ section, onClose }) => {
  const content = resumeData[section];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const renderContentItem = (item: ContentItem, index: number) => {
    return (
      <div key={index} className="content-item">
        {item.heading && (
          <h3 className="item-heading">{item.heading}</h3>
        )}
        {item.subheading && (
          <p className="item-subheading">{item.subheading}</p>
        )}
        {(item.date || item.location) && (
          <div className="item-meta">
            {item.date && <span className="item-date">{item.date}</span>}
            {item.location && <span className="item-location">{item.location}</span>}
          </div>
        )}
        {item.text && (
          <p className="item-text">{item.text}</p>
        )}
        {item.bullets && (
          <ul className="item-bullets">
            {item.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        )}
        {item.skills && (
          <div className="item-skills">
            {item.skills.map((skill, i) => (
              <span key={i} className="skill-tag">{skill}</span>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-icon">{content.icon}</span>
          <h2 className="modal-title">{content.title}</h2>
          <button className="modal-close" onClick={onClose}>
            <span>×</span>
          </button>
        </div>
        
        <div className="modal-content">
          {content.items.map((item, index) => renderContentItem(item, index))}
        </div>
        
        <div className="modal-footer">
          <span className="footer-hint">Press ESC or click outside to close</span>
        </div>
        
        {/* Decorative elements */}
        <div className="modal-corner top-left"></div>
        <div className="modal-corner top-right"></div>
        <div className="modal-corner bottom-left"></div>
        <div className="modal-corner bottom-right"></div>
      </div>
    </div>
  );
};

