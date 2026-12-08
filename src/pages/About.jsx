import React from 'react';

const About = () => {
  return (
    <div className="py-16 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-brand-navy mb-8 border-b pb-4">About NACHRED</h1>
      
      <section className="mb-12">
        <h2 className="text-xl font-bold text-brand-purple mb-4">Mandate</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
          <li>Identify and assess all hydropower resources in the country.</li>
          <li>Serve as a centre for training of high-level manpower in hydropower technology and management.</li>
          <li>Research into environmental problems associated with the development of hydropower stations.</li>
          <li>Serve as a resource centre offering advisory and research facilities for hydropower development.</li>
          <li>Liaise with similar institutions and organizations engaged in similar activities.</li>
          <li>Serve as a centre for equipment development in the hydropower sector.</li>
          <li>Disseminate the results of research and development through public awareness programmes, conferences, publications etc.</li>
          <li>Perform any other functions as may be directed by the Federal Government of Nigeria.</li>
        </ul>
      </section>

      <section className="mb-12 grid md:grid-cols-2 gap-8">
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="font-bold text-brand-navy mb-2">Our Vision</h3>
          <p className="text-sm text-gray-600">To be a World Class Centre for the advancement of knowledge in hydropower technology and management.</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="font-bold text-brand-navy mb-2">Our Mission</h3>
          <p className="text-sm text-gray-600">To conduct research and training that will enhance the development and application of hydropower as an important component of diverse energy sources that is needed for a stable and reliable energy sector in Nigeria.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-brand-purple mb-4">Collaborations</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
          <div className="p-3 bg-white shadow-sm border rounded">National Centre for Agricultural Mechanization (NCAM)</div>
          <div className="p-3 bg-white shadow-sm border rounded">Lower Niger River Basin Development Authority</div>
          <div className="p-3 bg-white shadow-sm border rounded">Nigeria Hydropower Professional Association (NHPA)</div>
          <div className="p-3 bg-white shadow-sm border rounded">N-HYPPADEC</div>
          <div className="p-3 bg-white shadow-sm border rounded">UNIDO</div>
          <div className="p-3 bg-white shadow-sm border rounded">University of Ilorin</div>
        </div>
      </section>
    </div>
  );
};

export default About;