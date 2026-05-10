import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { fetchCountriesData } from '../services/worldBankService';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js';
import { Radar, Bar } from 'react-chartjs-2';

// Register Chart.js elements
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

/**
 * CountryComparison Component for comparing data using Radar and Bar Charts
 */
const CountryComparison = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCountries, setSelectedCountries] = useState(['USA', 'CHN']); // Default selection

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      // Fetch a set of countries to compare
      const result = await fetchCountriesData(['USA', 'CHN', 'JPN', 'DEU', 'TUR', 'GBR', 'FRA'], 2022);
      setData(result);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCountryToggle = (code) => {
    if (selectedCountries.includes(code)) {
      if (selectedCountries.length > 1) {
        setSelectedCountries(selectedCountries.filter(c => c !== code));
      }
    } else {
      if (selectedCountries.length < 3) {
        setSelectedCountries([...selectedCountries, code]);
      } else {
        alert("En fazla 3 ülke karşılaştırabilirsiniz.");
      }
    }
  };

  const getFilteredData = () => {
    return data.filter(item => selectedCountries.includes(item.id));
  };

  const chartColors = [
    { bg: 'rgba(59, 130, 246, 0.2)', border: 'rgb(59, 130, 246)' }, // Blue
    { bg: 'rgba(239, 68, 68, 0.2)', border: 'rgb(239, 68, 68)' },   // Red
    { bg: 'rgba(16, 185, 129, 0.2)', border: 'rgb(16, 185, 129)' }, // Green
  ];

  // Prepare Radar Chart Data
  const filteredData = getFilteredData();
  const radarData = {
    labels: ['GSYH (Normalize)', 'Enflasyon', 'İşsizlik', 'Yaşam Süresi', 'İnternet Kullanımı'],
    datasets: filteredData.map((countryData, index) => {
      // Normalize GDP to a 0-100 scale for radar comparison (rough estimation based on US as max)
      const maxGDP = 25e12; // 25 Trillion rough max
      const normalizedGDP = (countryData.GDP / maxGDP) * 100;
      
      return {
        label: countryData.country,
        data: [
          normalizedGDP || 0,
          countryData.INFLATION || 0,
          countryData.UNEMPLOYMENT || 0,
          countryData.LIFE_EXPECTANCY || 0,
          countryData.INTERNET_USAGE || 0
        ],
        backgroundColor: chartColors[index].bg,
        borderColor: chartColors[index].border,
        borderWidth: 2,
      };
    }),
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: { display: false },
        suggestedMin: 0,
        suggestedMax: 100
      }
    }
  };

  // Prepare Bar Chart Data for precise GDP comparison
  const barData = {
    labels: filteredData.map(c => c.country),
    datasets: [
      {
        label: 'GSYH (Trilyon USD)',
        data: filteredData.map(c => c.GDP ? c.GDP / 1e12 : 0),
        backgroundColor: filteredData.map((_, i) => chartColors[i].bg.replace('0.2', '0.7')),
        borderColor: filteredData.map((_, i) => chartColors[i].border),
        borderWidth: 1,
        borderRadius: 4,
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <>
      <Helmet>
        <title>Ülke Karşılaştırma | Küresel Kalkınma İzleyici</title>
        <meta name="description" content="Ülkelerin ekonomik verilerinin grafiksel karşılaştırması." />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Ülke Karşılaştırma Modülü</h2>
          <p className="text-slate-500 text-sm mt-1">Radar ve Bar grafikleri ile ülkelerin temel göstergelerini kıyaslayın.</p>
        </div>

        {/* Country Selector */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wider">Karşılaştırılacak Ülkeleri Seçin (Maksimum 3)</h3>
          {loading ? (
            <div className="text-blue-600 animate-pulse">Ülkeler yükleniyor...</div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {data.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleCountryToggle(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCountries.includes(item.id)
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {item.country}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 h-[500px]">
          {/* Radar Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center">Çoklu Gösterge Analizi (Radar)</h3>
            <div className="flex-1 relative">
              {filteredData.length > 0 ? (
                <Radar data={radarData} options={radarOptions} />
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400">En az bir ülke seçin.</div>
              )}
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center">Net GSYH Karşılaştırması (Bar)</h3>
            <div className="flex-1 relative">
              {filteredData.length > 0 ? (
                <Bar data={barData} options={barOptions} />
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400">En az bir ülke seçin.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CountryComparison;
