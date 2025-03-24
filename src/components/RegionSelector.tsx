// File: src/components/RegionSelector.tsx

'use client';

import { useState, useEffect } from 'react';

const RegionSelector = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [country, setCountry] = useState('Loading...');
  const [language, setLanguage] = useState('EN');

  useEffect(() => {
    // Fetching the user's country using their IP address
    const fetchCountry = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/'); // Replace with your API
        const data = await response.json();
        setCountry(data.country_name || 'Unknown');
      } catch (error) {
        setCountry('Unknown');
      }
    };
    fetchCountry();
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Right sliding panel */}
      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-lg z-50 transition-transform transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ width: '30%' }}
      >
        <button className="text-gray-500 absolute top-3 right-3" onClick={onClose}>
          <span className="material-icons">close</span>
        </button>
        <h2 className="text-lg font-semibold mb-4">Change region</h2>
        <div className="flex border-b mb-4">
          <button className="flex-1 py-2 border-b-2 border-gray-800">Country</button>
          <button className="flex-1 py-2 text-gray-500">Language</button>
        </div>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4"
          />
          <p className="text-sm text-gray-500">You will be charged in</p>
          <ul>
            <li className="flex items-center gap-2 py-2">
              <input
                type="radio"
                name="region"
                id="country"
                checked
                readOnly
                className="cursor-pointer"
              />
              <label htmlFor="country" className="cursor-pointer">
                {country} - USD $
              </label>
            </li>
            {/* Example countries, can be extended */}
            <li className="flex items-center gap-2 py-2">
              <input type="radio" name="region" id="afghanistan" className="cursor-pointer" />
              <label htmlFor="afghanistan" className="cursor-pointer">
                Afghanistan - USD $
              </label>
            </li>
          </ul>
        </div>
        <button className="w-full py-2 bg-gray-800 text-white rounded-md">Apply</button>
      </div>

      {/* Background overlay that closes the selector on click */}
      <div className="flex-1 bg-black bg-opacity-50" onClick={onClose}></div>
    </div>
  );
};

export default RegionSelector;
