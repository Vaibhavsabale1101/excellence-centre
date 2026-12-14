import React from 'react';
import gpkLogo from '../assets/gpk-logo.png';

/**
 * Clean, background-free college emblem and title lockup.
 */
export default function InstituteHeader() {
  return (
    <div className="institute-header">
      <img
        src={gpkLogo}
        alt="Government Polytechnic Kolhapur emblem"
        className="institute-logo-clean"
      />
      <div className="institute-text-clean">
        <span className="institute-name-big">GOVERNMENT POLYTECHNIC KOLHAPUR</span>
        <span className="institute-sub-clean">AN AUTONOMOUS INSTITUTE</span>
      </div>
    </div>
  );
}
