import React from 'react';
import { reportsData } from '../data/nachredData';

const Research = () => {
  return (
    <div className="py-16 px-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-brand-navy mb-8">Research & Technical Reports</h1>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
        <h2 className="text-xl font-bold text-brand-purple mb-6">Technical Reports</h2>
        <ul className="space-y-4">
          {reportsData.map((report, index) => (
            <li key={index} className="flex gap-4 text-sm text-gray-700 pb-4 border-b border-gray-100 last:border-0">
              <span className="font-bold text-brand-navy">{index + 1}.</span>
              <span>{report}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Research;