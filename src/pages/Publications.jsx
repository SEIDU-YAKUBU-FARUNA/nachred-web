// src/pages/Publications.jsx
import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Search, X } from 'lucide-react';

function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px', ...options }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

const URL_REGEX = /(https?:\/\/[^\s]+)/g;

function renderTextWithLinks(text) {
  const parts = text.split(URL_REGEX);
  return parts.map((part, idx) => {
    if (URL_REGEX.test(part)) {
      URL_REGEX.lastIndex = 0;
      const cleanHref = part.replace(/\s+/g, '').replace(/[.,;]+$/, '');
      const trailingPunct = part.slice(cleanHref.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleanHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0284c7] hover:text-[#0369a1] underline underline-offset-2 break-all font-medium transition-colors"
          >
            {cleanHref}
          </a>
          {trailingPunct}
        </React.Fragment>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const Publications = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const publicationsData = [
    {
      num: 1,
      year: '2024',
      text: 'G. Adeogun, A. W. Mansur, A. A. Mohammed (2024) Effects of Resampled DEM on Watershed Characteristics and Prediction of Sediment Load in Oyun Watershed, Kwara, Nigeria Journal of Civil Engineering and Urbanism,14(2):1-7. DOI: https://dx.doi.org/10.54203/jceu.2024.xx',
    },
    {
      num: 2,
      year: '2023',
      text: 'Oladeji, A. S., Akorede M. F., Aliyu S., Mohammed A.A. and Salami A.W. (2023) Overview of Off-Grid Rural Electrification Programme in Nigeria. Journal of Sustainable Energy, 14(2): 104-119.',
    },
    {
      num: 3,
      year: '2022',
      text: 'A. Mohammed, B. F. Sule, A. W. Salami, A. G. Adeogun, A. M. Ayanshola and A. S. Oladeji (2022) Prediction and Simulation of Kainji Hydropower Reservoir Operation in Nigeria. Nigeria Journal of Engineering, 29(1): 29-35. http://www.njeabu.com.ng/fulltext/192-1588224919.pdf?1656406514',
    },
    {
      num: 4,
      year: '2021',
      text: 'Adeogun, A. G., Abdullahi, A., Ganiyu, H. O. and Mohammed, A. A. (2021) Simulation of Sediment Concentration, Nitrogen and Phosphorus Loads: Case Study of Landzu River Watershed, Nigeria. Uniport Journal of Engineering and Scientific Research (UJESR), 5 (2): 157-165. https://www.ujesr.org/images/vol5no2/Article-17.pdf',
    },
    {
      num: 5,
      year: '2021',
      text: 'G. Adeogun, A. A. Mohammed, H. O. Ganiyu and A. W. Salami (2021) GIS-based Approach for Morphometric Characteristics and Development of Hydrographs for the Upper Watershed of Jebba Reservoir, Nigeria. Ethiopian Journal of Science and Technology (EJST), 14 (3): 243-261. https://www.ajol.info/index.php/ejst/article/download/215751/203460',
    },
    {
      num: 6,
      year: '2021',
      text: 'S. Oladeji, M. F. Akorede, A. Salihu, A. A. Mohammed and A. W. Salami (2021) Simulation-based Optimization of Hybrid Renewable Energy System for Off-grid Rural Electrification. International Journal of Renewable Energy Development, 10 (4): 667-686. https://ejournal.undip.ac.id/index.php/ijred/article/view/31316',
    },
    {
      num: 7,
      year: '2020',
      text: 'A. Mohammed, A. G. Adeogun, A. W. Salami and O. O. Adeleke (2020) A GIS-Based Approach for Morphometric Characteristics and Development of Hydrographs for Landzu Watershed, Niger State, Nigeria. Uniport Journal of Engineering and Scientific Research (UJESR), 5(2): 38-50. https://www.ujesr.org/images/vol5no2/Article-5.pdf',
    },
    {
      num: 8,
      year: '2020',
      text: 'S. Oladeji, M. F. Akorede, A. A. Mohammed and A. G. Adeogun (2020) Investigation of Small Hydropower Potential of River Oshin in Kwara State, North Central, Nigeria. A Paper Accepted for Publication at the Arid Zone journal of Engineering, Technology and Environment (AZOJETE), 16(2): 321-336. https://www.azojete.com.ng/index.php/azojete/article/view/219/147',
    },
    {
      num: 9,
      year: '2024',
      text: 'Ladokun L. L. (2024) Hydrodynamic Performance Assessment of Straight and Helical Hydrokinetic Turbine Hydrofoil-Blade Sections in River Oyun, North Central Nigeria, Mekanika: Majalah Ilmiah Mekanika, Vol 23(2), pp 168-177. Available at: https://dx.doi.org/10.20961/mekanika.v23i2.92527',
    },
    {
      num: 10,
      year: '2023',
      text: 'Chindo A. A., Sule, B. F., Balogun, O. S., Salami A. W. and Ladokun L. L. (2023) A Complementary Approach to Predicting the Magnitude of Flood Along Foma River Using Cross-sectional Variables, Acta Technica Corviniensis – Bulletin of Engineering, 16(1), 77-82. Available at: https://acta.fih.upt.ro/pdf/2023-1/ACTA-2023-1-14.pdf',
    },
    {
      num: 11,
      year: '2022',
      text: 'Ajao, K. R., Ladokun, L. L., Ogunmokun, A. A., Raji, A. I. and Chindo, A. A. (2022) Feasibility of Large-Scale Combined-cycle Hydroelectric Power Generation at Shiroro Hydroelectric Power Station, Nigeria. Journal of Applied Sciences & Environmental Management (JASEM), JASEM-02-1932. Available at: https://www.ajol.info/index.php/jasem/article/view/226869',
    },
    {
      num: 12,
      year: '2022',
      text: 'Balogun O., Alao, V., Babatope, P. and Ladokun, L. L. (2022) Improved Hydrodynamic Efficiency of Kaplan Hydro Turbine through Varying Blade Number and Length, International Journal of Advanced Engineering Research and Science (IJAERS), Vol-9, Issue-3; pp 293 – 303. Available online at: https://ijaers.com/issue-detail/vol-9-issue-3/',
    },
    {
      num: 13,
      year: '2019',
      text: 'Adeogun, A. G., Ganiyu, H. O., Ladokun, L. L., Ibitoye, B. A. (2019) Evaluation of hydrokinetic energy potentials of selected rivers in Kwara State, Nigeria; Environmental Engineering Research 2020; 25(3):267-273. Available at: https://www.eeer.org/upload/eer-2018-028.pdf',
    },
    {
      num: 14,
      year: '2018',
      text: 'Ladokun, L. L., Sule, B. F., Ajao, K. R., Adeogun, A. G. (2018) Resource Assessment And Feasibility Study For The Generation Of Hydrokinetic Power In The Tailwaters Of Selected Hydropower Stations In Nigeria, Water Science Journal (Elsevier). Available at: https://www.sciencedirect.com/science/article/pii/S1110492 91730089',
    },
    {
      num: 15,
      year: '2021',
      text: 'AS Oladeji, MF Akorede, S Aliyu, AA Mohammed, AW Salami (2021) Simulation-Based Optimization of Hybrid Renewable Energy System for Off-grid Rural Electrification. International Journal of Renewable Energy Development 10 (4)',
    },
    {
      num: 16,
      year: '2015',
      text: 'AS Oladeji, BF Sule (2015) Electrical load survey and forecast for a decentralized hybrid power system at Elebu, Kwara State, Nigeria. Nigerian Journal of Technology 34 (3), 591-598',
    },
    {
      num: 17,
      year: '2017',
      text: 'AS Oladeji, OS Balogun, SO Aliyu (2017) Use of standalone photovoltaic system for office building: the case study of National Centre for Hydropower Research and Development, Nigeria. Nigerian Journal of Technology 36 (4), 1208-1217',
    },
    {
      num: 18,
      year: '2020',
      text: 'MF Akorede, AS Oladeji, BO Ariyo, IOA Omeiza, M Marzband (2020) Review of researches on techno-economic analysis and environmental impact of hybrid energy systems. Jordan Journal of Electrical Engineering 6 (2), 78',
    },
    {
      num: 19,
      year: '2021',
      text: 'AD Oladeji, SI Nuhu (2021) Awareness and utilization of e-learning technologies in teaching and learning of business education courses in universities in kwara state. Al-hikman Journal of Education 8 (1), 315-324',
    },
    {
      num: 20,
      year: '2020',
      text: 'AS Oladeji, MF Akorede, AA Mohammed, AG Adeogun, AW Salami (2020) Investigation of Small Hydropower Potential of River Oshin in Kwara State, North Central, Nigeria. ARID ZONE JOURNAL OF ENGINEERING, TECHNOLOGY AND ENVIRONMENT 16 (2), 321-336',
    },
    {
      num: 21,
      year: '2019',
      text: 'AS Oladeji, MF Akorede (2019) Assessment of solar and hydropower energy potentials of three rural communities in Nigeria. 2019 IEEE PES/IAS PowerAfrica, 187-192',
    },
    {
      num: 22,
      year: '2022',
      text: 'OF Atilola, MF Akorede, GA Olarinoye, AS Oladeji (2022) Optimal Sizing and Techno-economic Analysis of an Off-grid Solar Photovoltaic System for Rural Electrification. 2022 IEEE PES/IAS PowerAfrica, 1-5',
    },
    {
      num: 23,
      year: '2015',
      text: 'A Oladeji, B Sule, O Balogun (2015) Techno-Economic and Environmental Feasibility Study of Using Solar LED Streetlight in Nigeria: A Case in the City of Ilorin Kwara State, National Centre for Hydropower Research and Development, Energy Commission of Nigeria, 978-978',
    },
    {
      num: 24,
      year: '2022',
      text: 'AA Mohammed, BF Sule, AW Salami, AG Adeogun, AM Ayanshola (2022) Prediction and Simulation of Kainji Hydropower Reservoir Operation in Nigeria, Nigerian Journal of Engineering 29 (1), 29-35',
    },
    {
      num: 25,
      year: '2024',
      text: 'AS Oladeji, OF Atilola, JI Olaniyi (2024) Optimizing hybrid renewable energy systems for rural electrification: a case study of selected villages in Kwara State, Nigeria. Nigerian Journal of Technological Development 21 (4), 1-12',
    },
    {
      num: 26,
      year: '2022',
      text: 'MF Akorede, O Ibrahim, AO Otuoze, AS Oladeji, AO Zubair, MO Tijani (2022) Technical Losses Computation of a Typical Nigerian Radial Distribution Feeder using the Forward/Backward Sweep Approach. 2022 IEEE Nigeria 4th International Conference on Disruptive Technologies',
    },
    {
      num: 27,
      year: '2018',
      text: 'AS Oladeji, MF Akorede (2018) Estimation of Future Energy Demands for Rural Off-Grid: A Methodology. Journal of Engineering Research 23 (1), 67-82',
    },
    {
      num: 28,
      year: '2016',
      text: 'Ladokun, L. L., Ajao, K. R. and Sule, F. B. (2016) Structural and Hydrodynamic Modeling of A Prototype Hybrid Kinetic Energy Hydro Turbine For Off-Grid Power Generation, African Journal of Renewable and Alternative Energy Vol. 2.',
    },
    {
      num: 29,
      year: '2016',
      text: 'Ladokun, L. L., Ajao, K. R. and Sule, B. F. (2016) Hydrokinetic Energy Resource Estimates Of River Ero At Lafiagi, Kwara State, North-Central Nigeria, Nigerian Journal of Technological Research, Federal University Technology, Minna. Available online at: https://www.ajol.info/index.php/njtr/article/view/145093',
    },
    {
      num: 30,
      year: '2017',
      text: 'A. Mohammed, B. F. Sule and A. W. Salami (2017) Statistical Analysis of Physico-Chemical Parameters at Kainji Hydropower Reservoir, Nigeria, Malaysian Journal of Civil Engineering, 29(2): 157-175. https://journals.utm.my/mjce/article/view/15596/7089',
    },
    {
      num: 31,
      year: '2017',
      text: 'A. Mohammed, B. F. Sule and A. W. Salami (2017) Application of ANOVA Statistical Tool for Water Quality Management of Kainji Reservoir. Umudike Journal of Engineering and Technology (UJET), 3(1): 9-25. https://ujetmouau.net/journal_paper.aspx?PID=81',
    },
    {
      num: 32,
      year: '2016',
      text: 'A. W. Salami, O. T. Amoo, J. A. Adeyemo, A. A. Mohammed and A. G. Adeogun (2016) Morphometrical Analysis and Peak Runoff Estimation for the Sub-Lower Niger River Basin, Nigeria. Slovak Journal of Civil Engineering, 24(1): 6-16. https://sciendo.com/article/10.1515/sjce-2016-0002',
    },
    {
      num: 33,
      year: '2015',
      text: 'A.W. Salami, A. A. Mohammed and D. O. Olukanni (2015) A Review of Models for Evaluation of Climate Change Impact on Water Resources. British Journal of Applied Science & Technology, 8(3): 226-237. https://www.academia.edu/80349836/A_Review_of_Models_for_Evaluation_of_Climate_Change_Impact_on_Water_Resources',
    },
    {
      num: 34,
      year: '2015',
      text: 'A.W. Salami, A. A. Mohammed, J. A. Adeyemo and O. K. Olanlokun (2015) Assessment of Impact of Climate Change on Runoff in the Kainji Lake Basin using Statistical Methods. International Journal of Water Resources and Environmental Engineering, 7(2): 7-16. https://academicjournals.org/journal/IJWREE/article-full-text-pdf/C41341F51157',
    },
    {
      num: 35,
      year: '2015',
      text: 'A.W. Salami, A. A. Mohammed and J. A. Adeyemo (2015) Modeling of Reservoir Inflow for Hydropower Dams using Artificial Neural Network. Nigerian Journal of Technology (NIJOTECH), 34(1): 28-36. https://www.nijotech.com/index.php/nijotech/article/view/888/ 750',
    },
    {
      num: 36,
      year: '2017',
      text: 'Ladokun, L. L., Ajao, K. R. and Sule, B. F. (2017) Riverine Hydrokinetic Energy Potential in Selected Rivers in North Central, Nigeria, Journal of Engineering Research, Vol. 22, No 1, pp 45-56. Available at: http://crj.unilag.edu.ng/index.php/jer/article/view/302',
    },
    {
      num: 37,
      year: '2015',
      text: 'Ladokun, L. L., Ajao, K. R. and Sule, B. F. (2015) Regional Scale Assessment of the Gross Hydrokinetic Energy Potentials of Some Rivers In Lower Niger River Basin, Nigeria, Nigerian Journal of Technology (NIJOTECH), Vol. 34. No. 1. April 2015.. Available at: https://www.nijotech.com/index.php/nijotech/article/view/950',
    },
    {
      num: 38,
      year: '2013',
      text: 'Ladokun, L. L., Ajao, K. R. and Sule, B. F. (2013) Hydrokinetic Energy Conversion Systems: Potentials and Challenges in Nigerian Hydrological Setting, Nigerian Journal of Technology (NIJOTECH), Vol. 32. No. 3. November 2013, pp. 538 – 549. Available at: https://www.nijotech.com/index.php/nijotech /article/view/707',
    },
    {
      num: 39,
      year: '2012',
      text: 'Ladokun, L.L., Waheed, M. A. and Oladeji, A. S. (2012) Field Tests of a Fixed Receiver Moving Collector (FRMC) Parabolic Solar Concentrator For Selected Sky Conditions in Ogbomoso, Nigeria, Nigerian Journal of Solar Energy, Vol 23, pp 146-157',
    },
    {
      num: 40,
      year: '2012',
      text: 'Oladeji, A. S. and Ladokun, L.L. (2012) Design and Construction of a 220V, 50Hz, 5000VA, Solar Inverter for Off-grid Locations in South-western Nigeria, Nigerian Journal of Solar Energy, Vol 23, pp 1-11',
    },
    {
      num: 41,
      year: '2019',
      text: 'A. Mohammed, B. F. Sule, A. W. Salami and A. G. Adeogun (2019) Optimization of Energy Generation Based on Operations and Ecological Integrity Requirements. Slovak Journal of Civil Engineering, 27(3): 56-63. https://www.sciendo.com/article/10.2478/sjce-2019-0022',
    },
    {
      num: 42,
      year: '2018',
      text: 'A. Mohammed, B. F. Sule, A. W. Salami and A. G. Adeogun (2018) Optimization of Kainji Reservoir Yield Based on Operations and Ecological Integrity Requirements. Umudike Journal of Engineering and Technology (UJET), 4(3): 20-36. https://ujetmouau.net/journal_paper.aspx?PID=164',
    },
    {
      num: 43,
      year: '2018',
      text: 'A. Mohammed, B. F. Sule and A. W. Salami (2018) Modeling Dissolved Oxygen (DO) Concentration at Kainji Hydropower Reservoir Using Artificial Neural Network. Malaysian Journal of Civil Engineering (MJCE), 30(3): 452-465. https://journals.utm.my/mjce/article/view/16071/7517',
    },
    {
      num: 44,
      year: '2018',
      text: 'A. Mohammed, A. W. Salami, B. F. Sule and J. P. Adikwu (2018) Trend Analysis of Meteorological Parameters for Osogbo, Nigeria. Umudike Journal of Engineering and Technology (UJET), 4(1): 35-44. https://ujetmouau.net/journal_paper.aspx?PID=127',
    },
    {
      num: 45,
      year: '2017',
      text: 'A.G. Adeogun, B. F. Sule and A. A. Mohammed (2017) Comparative Cost Analysis of Direct Sediment Control of Jebba Hydropower Reservoir, Nigeria. USEP: Journal of Research Information in Civil Engineering, 14(3): 1687- 1699. https://acrobat.adobe.com/link/track?uri=urn%3Aaaid%3Ascds%3AUS%3Acbe3cd19-9650-473f-8c7e-3ecc3f3d5370#pageNum=1',
    },
    {
      num: 46,
      year: '2014',
      text: 'A.W. Salami, A. A. Mohammed and O. G. Okeola (2014) Evaluation of Climate Change Impact on Runoff in the Kainji Lake Basin using Artificial Neural Network Model (ANN). Malaysian Journal of Civil Engineering, 26(1): 35-50. http://engineering.utm.my/civil/mjce/wp-content/uploads/sites/40/2014/04/261-Paper-3.pdf',
    },
    {
      num: 47,
      year: '2014',
      text: 'A.W. Salami, A. A. Mohammed, Z. H. Abdulmalik and O. K. Olanlokun (2014) Trend Analysis of Hydro-Meteorological Variables using the Mann-Kendall Trend Test: Application to the Niger River and the Benue Sub-Basins in Nigeria. International Journal of Technology (IJTech), 2: 100-110. https://ijtech.eng.ui.ac.id/download/article/1297',
    },
    {
      num: 48,
      year: '2019',
      text: 'Chindo, A. A., Shaharanee, I.N.M. and Jamil, J.M. (2019). A conceptual Framework for Predicting the Effects of Encroachment on Magnitude of Flood in Foma-river area. kwara state, Nigeria using data mining techniques. Test Engineering and Management, Published by; The Mattingley Publishing Co, inc. http://testmagzine.biz/ index.php/testmagzine/article/view/520/471',
    },
    {
      num: 49,
      year: '2019',
      text: 'Chindo, A. A., Shaharanee, I.N.M. and Jamil, J.M. (2019). Performance Measure on Multiclass Classification in Data Mining Technique. Accepted as Poster Presentation for Contributed Paper Sessions (CPS) at the 62nd ISI World Statistics Congress. Kuala Lumpur, Malaysia 2019',
    },
    {
      num: 50,
      year: '2019',
      text: 'Chindo, A. A. (2019). Climate Change and Seasonal Effects on Magnitude of Flood in Ilorin metropolis, Kwara State Nigeria Using Data Mining Technique. Accepted for an Oral Presentation at the 3rd International Conference of Professional Statisticians Society of Nigeria (PSSN)- ABU ZARIA 2019.',
    },
    {
      num: 51,
      year: '2013',
      text: 'Akeyede I. , Chindo, A.A. and Babalola, O. A. (2013). Estimating True Movement in Time Series as Linear Combination of Two Indicators. Book of Abstract, Nigerian Statistical Association. pp 43',
    },
    {
      num: 52,
      year: '2006',
      text: 'Chindo, A.A. (2006). Effects of experience in Handling Teaching Aids on Junior School Students’ Performance in Mathematics in Kwara State. Nigerian Journal of Educational Studies And Research (NJESR), Vol 7, pp 201',
    },
    {
      num: 53,
      year: '2014',
      text: 'Akeyede I. , Chindo, A.A. and Babalola, O. A.(2014). Estimating True Movement in Time Series as Linear Combination of Two Indicators. Journal of the Nigerian Statistical Association, pp 88-99.',
    },
    {
      num: 54,
      year: '2016',
      text: 'Bature, T.A., Bukoye, A., Akeyede, I., Chindo, A.A. and Babalola, A.O (2016): The Effect of Sampling Errors on Single Sampling Plan Rectifying Inspection. Proceeding of 40th Annual Conference of Nigeria Statistical Association (NSA), University of Abuja, September 7-6, 2016.',
    },
    {
      num: 55,
      year: '2021',
      text: 'Chindo, A. A. (2021).Use of GIS and Site Observations to Complement the Prediction of Magnitude of Flood along Foma River Areas. Programme of Events And Book of Abstract, A 2-Day Workshop And Exhibition organized by The National Centre for Hydropower Research And Development, University of Ilorin, in Conjunction with RHOCOM Technology Ltd.. 23rd to 24th November 2021.',
    },
    {
      num: 56,
      year: '2021',
      text: 'Chindo, A. A., B.F. Sule, O.S. Balogun, A.W. Salami, A. Balogun, & I.T. Adedayo. (2021) Application if GIS and Site Observations to Complement the Prediction of Magnitude of Flood along Foma River Areas Ilorin Kwara State. Technical Report Number 19 of National Centre for Hydropower Research and Development, University of Ilorin. ISBN: 978-978-59642-3-3.',
    },
    {
      num: 57,
      year: '2022',
      text: 'Ajao, K.R., Ladokun, L.L, Ogunmokun, A.A, Chindo, A.A. and Raji, A.I (2022): Feasibility of Large-Scale Combined-Cycle Hydroelectric Power Generation at Shiroro Hydroelectric Power Station, Nigeria. Journal of Applied Sciences and Environmental Management. Vol. 26 (4) 647- 654 April 2022. PRINT ISSN 1119-8362',
    },
    {
      num: 58,
      year: '2022',
      text: 'Chindo, A. A. (2022). A complementary Approach in Predicting Magnitude of Flood along Foma River Using Cross-sectional Variables. Book of Abstract, Professional Statisticians Society of Nigeria’s 6th International Conference, Yaba College of Technology. Lagos. pp 6',
    },
    {
      num: 59,
      year: '2022',
      text: 'Chindo, A. A., Fatai, B. S., Balogun, A.S., Salami, W. A., &Laniran, L.L. (2022) Complementary Approach to Predicting Magnitude of Flood along Foma River Using Cross-sectional Variables. ACTATECHNICA CORVINIENSIS – Bullentin of Engineering TOME XV, Annals of Faculty of Engineering Hunedoara, Fascicule 4 (October -December).',
    },
    {
      num: 60,
      year: '2023',
      text: 'Chindo, A. A. (2023) Use of Cross-Sectional Variables to Complement the Prediction of Magnitude of Flood along Foma River Areas. KolaDaisi University Journal of Applied Sciences (KUJAS) Ibadan, Volum 1. ISSN 2955-0734',
    },
    {
      num: 61,
      year: '2024',
      text: 'A. A. Chindo & O.S. Balogun (2024). Performance Measure on an Imbalanced Sampling Distribution for Multi-Class Problems. Book of Abstract, Department of Statistics University of Nigeria, Nsuka’s International Conference of Statistical Theory, Methods and Application (ICSTMA). 25th & 26th APRIL 2024 (VIRTUAL)',
    },
    {
      num: 62,
      year: '2022',
      text: 'Adelaja, A.R. and Abdulkadir, K.O. (2022). The Need for Environmental Impact Assessment: An Insight into Nigerian Small Hydropower Plants (A Review). International Journal of Innovative Science and Research Technology. ISSN NO: 2456-2165',
    },
    {
      num: 63,
      year: '2024',
      text: 'Ajenikoko, G. A., Balogun, A., Olayinka, T. T., Ajenikoko, A. O., Oseni, J. M., & Eboda, A. W. (2024). Investigation of distribution system stability with incorporation of capacitor switching: A case study of Monatan 11 kV distribution system. International Journal of Engineering Inventions, 13(1), 107–121.',
    },
    {
      num: 64,
      year: '2024',
      text: 'Ajenikoko, G. A., Balogun, A., Ajenikoko, A. O., Olayinka, T. T., Olatunde, H. O., & Daniel, A. (2024). Importance of synchronous compensator for suitable solution of mitigating power quality problem on electrical power system. International Journal of Engineering Research and Development, 20(3), 192–203.',
    },
    {
      num: 65,
      year: '2024',
      text: 'Balogun, A., & Adebayo, I. G. (2024). Application of hybridized model of shunt and series FACTS controllers for improvement of generator oscillation damping stability of electrical power system. International Journal of Scientific Research & Engineering Trends, 10(5), Sept-Oct.',
    },
    {
      num: 66,
      year: '2025',
      text: 'Balogun, A., & Ibrahim, R. I. (2025). Application of voltage source converter-based flexible alternating current transmission system devices for stability of electrical power system: A review. International Journal of Engineering and Modern Technology, 11(2), 15–28. https://doi.org/10.56201/ijemt.vol11.no2.2025.pg15.28',
    },
    {
      num: 67,
      year: '2024',
      text: 'Balogun, A., & Adebayo, I. G. (2024). Improvement of electrical power load demand and stability in electrical power system with incorporation of wind power generation. International Journal of Science, Engineering, and Technology. ISSN (Online): 2348-4098, ISSN (Print): 2395-4752.',
    },
    {
      num: 68,
      year: '2025',
      text: 'Balogun, A., & Nahum Samuel Dwado (2025). Impact of distributed generation on protective coordination of electrical distribution system: A review. International Journal of Engineering and Modern Technology (IJEMT), 11(2), 98–106. https://doi.org/10.56201/ijemt.vol.11.no2.2025.pg98.106',
    },
    {
      num: 69,
      year: '2022',
      text: 'Balogun, Abass. (2022). Analysis of Power Quality Problems on Nigerian 330KV Power System using Statcom with Voltage Sensitivity Index. Innovative Systems Design and Engineering, 12(6). ISSN 2222-1727 (Paper), ISSN 2222-2871 (Online).',
    },
    {
      num: 70,
      year: '2022',
      text: 'Ajenikoko, G. A., & Balogun, Abass. (2022). Effect of Capacitor Switching on Reactive Power Control in Electrical Distribution Network. Computer Engineering and Intelligent Systems, 13(4). ISSN 2222-1719 (Paper), ISSN 2222-2863 (Online).',
    },
    {
      num: 71,
      year: '2022',
      text: 'Ajenikoko, G. A., & Balogun, Abass. (2022). Life Span Assessment of the Insulation of Power Transformers: A Review. Journal of Energy Technologies and Policy, 12(3). ISSN 2224-3232 (Paper), ISSN 2225-0573 (Online).',
    },
    {
      num: 72,
      year: '2021',
      text: 'Ajenikoko, G. A., & Balogun, A. (2021). Faults Analysis on Electrical Power Transmission Lines Using Probabilistic Transmission Line Model in Nigeria: A Case Study. 2021 Discovery Scientific Society. Licensed under a Creative Commons Attribution 4.0 International License. Indian Journal of Engineering, 18(49), 2021.',
    },
    {
      num: 73,
      year: '2021',
      text: 'Ajenikoko, G. A., Bolarinwa, S. A., & Balogun, Abass. (2021). Comparative Review of Power Systems Faults Prediction Models. Computer Engineering and Intelligent Systems, 12(3). ISSN 2222-1719 (Paper), ISSN 2222-2863 (Online).',
    },
    {
      num: 74,
      year: '2021',
      text: 'Ajenikoko, G. A., Eboda, A. W., Balogun, Abass, Shittu, A. M., & Mukhtar, Y. (2021). Analysis of the Effect of Distributed Generation on Loss Reduction in Electrical Distribution Network. Journal of Energy Technologies and Policy, 11(6). ISSN 2224-3232 (Paper), ISSN 2225-0573 (Online).',
    },
  ];

  const filteredPublications = publicationsData.filter(
    (pub) =>
      pub.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.year.includes(searchTerm) ||
      String(pub.num) === searchTerm.trim()
  );

  const publicationMetrics = [
    {
      label: 'Archive Scope',
      value: `${publicationsData.length} Indexed Works`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      label: 'Matching Results',
      value: `${filteredPublications.length} Shown`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      label: 'Research Focus',
      value: 'Hydropower, Basins & Renewables',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans selection:bg-sky-500 selection:text-white pb-24 overflow-x-hidden">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.12); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.88); }
          60% { opacity: 1; transform: scale(1.03); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-float { animation: floatY 4.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatY 6.5s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulseGlow 3.8s ease-in-out infinite; }
        .animate-bounce-in { animation: bounceIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
      `}</style>

      {/* ============= 1. HERO BANNER WITH BACKGROUND IMAGE & LIGHT GRADIENT ============= */}
      <section className="relative text-white py-28 px-4 text-center overflow-hidden bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-85"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=2000')",
            transform: `scale(1.06) translateY(${scrollY * 0.12}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* Light Blue-Slate Gradient Overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.22), transparent 65%), linear-gradient(180deg, rgba(12, 74, 110, 0.36) 0%, rgba(15, 23, 42, 0.56) 100%)',
          }}
        />

        {/* Ambient Blue Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl z-10 pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-8 right-10 w-64 h-64 bg-blue-300/10 rounded-full blur-3xl z-10 pointer-events-none animate-float-slow"></div>
        <div className="absolute top-16 left-10 w-52 h-52 bg-sky-200/10 rounded-full blur-3xl z-10 pointer-events-none animate-float"></div>

        <div
          className="max-w-4xl mx-auto relative z-20"
          style={{
            transform: `translateY(${scrollY * 0.16}px)`,
            opacity: Math.max(0, 1 - scrollY / 650),
          }}
        >
          <div className="inline-flex items-center gap-2 bg-slate-900/75 border border-sky-300/40 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-sky-200 mb-6 backdrop-blur-md shadow-md animate-bounce-in">
            <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span>
            Selected Published Research Papers and Findings (Journal Articles) (2010 – 2025)
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 uppercase tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.85s_ease-out_0.15s_both]">
            Our <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Publications</span>
          </h1>

          <p className="text-base md:text-lg text-white max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_0.95s_ease-out_0.3s_both]">
            Peer-reviewed journal articles, conference proceedings, technical reports, and hydrological studies from NACHRED researchers.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-20 mb-12">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {publicationMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/90 hover:border-sky-500/40 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {metric.icon}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">{metric.label}</p>
                  <p className="text-xs md:text-sm font-bold text-slate-200">{metric.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ============= 3. SEARCH BAR & PUBLICATIONS ARCHIVE ============= */}
      <section className="max-w-6xl mx-auto px-4 relative z-20">
        <div className="bg-white p-5 sm:p-6 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-[28rem]">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search by author, year, or title..."
              className="w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-sky-500/20 text-sm text-slate-800 placeholder:text-slate-400 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm font-extrabold text-[#0369a1] bg-sky-50 border border-sky-200/80 px-5 py-2.5 rounded-xl shrink-0">
            <BookOpen size={18} className="text-[#0284c7]" />
            <span>
              Total: {publicationsData.length}
              {searchTerm ? ` (${filteredPublications.length} shown)` : ''}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 overflow-hidden">
          {/* Header Row */}
          <div className="hidden md:grid grid-cols-12 gap-4 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider px-6 py-4">
            <div className="col-span-1">#</div>
            <div className="col-span-2">Year</div>
            <div className="col-span-9">Publication Details</div>
          </div>

          {/* Data Rows */}
          <div className="divide-y divide-slate-100">
            {filteredPublications.length > 0 ? (
              filteredPublications.map((pub) => (
                <div
                  key={pub.num}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-4 px-5 sm:px-6 py-4 hover:bg-sky-50/50 transition-colors duration-200 items-start"
                >
                  {/* Number & Year on mobile / separate cols on desktop */}
                  <div className="md:col-span-1 flex items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-500">
                      {pub.num}.
                    </span>
                    <span className="md:hidden inline-block bg-sky-50 text-[#0369a1] border border-sky-200/80 font-extrabold text-xs px-3 py-0.5 rounded-full">
                      {pub.year}
                    </span>
                  </div>

                  {/* Year Column (Desktop) */}
                  <div className="hidden md:flex md:col-span-2 items-center">
                    <span className="inline-block bg-sky-50 text-[#0369a1] border border-sky-200/80 font-extrabold text-xs px-3.5 py-1 rounded-full">
                      {pub.year}
                    </span>
                  </div>

                  {/* Publication Text Column */}
                  <div className="md:col-span-9">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {renderTextWithLinks(pub.text)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-slate-500">
                <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
                <p className="text-sm font-medium">No publications found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Publications;