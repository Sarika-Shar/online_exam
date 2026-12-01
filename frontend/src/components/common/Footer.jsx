import React from 'react';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Shared copyright footer displayed across portal pages and the login screen.
 */
const Footer = ({ variant = 'default' }) => {
  if (variant === 'auth') {
    return (
      <footer className="position-relative text-center text-white-50 small mt-4 px-2" style={{ zIndex: 1 }}>
        <div>
          &copy; {CURRENT_YEAR} Online Exam Portal. All rights reserved. &bull; Design &amp; developed by -{' '}
          <span className="text-white fw-semibold">Sarbit Infotech</span>.
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-white border-top py-3 px-3 px-md-4 mt-auto">
      <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-1 text-muted small text-center text-sm-start">
        <span>&copy; {CURRENT_YEAR} Online Exam Portal. All rights reserved.</span>
        <span>
          Design &amp; developed by - <strong className="text-dark fw-semibold">Sarbit Infotech</strong>.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
