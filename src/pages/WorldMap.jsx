import { useState, useEffect, memo } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  Sphere,
  Graticule
} from 'react-simple-maps';
import { scaleLinear } from 'd3-scale';
import { fetchCountriesData } from '../services/worldBankService';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// We need an ISO code mapper since the topojson uses numeric IDs or different ISOs
// For simplicity in this demo, we'll try to match by name or show sample data distribution.

const WorldMap = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tooltipContent, setTooltipContent] = useState("");
  const [selectedMetric, setSelectedMetric] = useState('GDP'); // GDP, INFLATION, UNEMPLOYMENT

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      // Fetch a larger set of countries for the map
      const countries = ['USA', 'CHN', 'JPN', 'DEU', 'GBR', 'FRA', 'IND', 'ITA', 'BRA', 'CAN', 'RUS', 'AUS', 'ESP', 'MEX', 'IDN', 'TUR', 'NLD', 'CHE', 'SAU', 'ARG'];
      const result = await fetchCountriesData(countries, 2022);
      setData(result);
      setLoading(false);
    };
    loadData();
  }, []);

  // Create a color scale for the map based on the selected metric
  const getScale = () => {
    if (data.length === 0) return scaleLinear().domain([0, 100]).range(["#e2e8f0", "#e2e8f0"]);

    const values = data.map(d => d[selectedMetric]).filter(v => v !== undefined && v !== null);
    const min = Math.min(...values);
    const max = Math.max(...values);

    // Using Tailwind blue colors essentially
    return scaleLinear()
      .domain([min, max])
      .range(["#eff6ff", "#1d4ed8"]); // blue-50 to blue-700
  };

  const colorScale = getScale();

  const getCountryValue = (countryName) => {
    // Basic string matching. TopoJSON names might differ slightly from WB API names.
    const found = data.find(d => 
      d.country.toLowerCase().includes(countryName.toLowerCase()) || 
      countryName.toLowerCase().includes(d.country.toLowerCase())
    );
    return found ? found[selectedMetric] : null;
  };

  const formatValue = (value) => {
    if (value === null || value === undefined) return 'Veri Yok';
    if (selectedMetric === 'GDP') return `$${(value / 1e12).toFixed(2)} Trilyon`;
    return `${value.toFixed(2)}%`;
  };

  return (
    <>
      <Helmet>
        <title>Dünya Haritası | Küresel Kalkınma İzleyici</title>
        <meta name="description" content="Dünya haritası üzerinde ekonomik verilerin görselleştirilmesi." />
      </Helmet>

      <div className="space-y-6 flex flex-col h-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Dünya Haritası Görünümü</h2>
            <p className="text-slate-500 text-sm mt-1">Isı haritası üzerinden bölgesel dağılımı inceleyin.</p>
          </div>
          
          <div className="bg-white p-1 rounded-lg border border-slate-200 shadow-sm flex">
            {['GDP', 'INFLATION', 'UNEMPLOYMENT'].map(metric => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedMetric === metric 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {metric === 'GDP' ? 'GSYH' : metric === 'INFLATION' ? 'Enflasyon' : 'İşsizlik'}
              </button>
            ))}
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-1 bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden relative flex flex-col">
          {loading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 backdrop-blur-sm">
              <div className="text-blue-600 font-medium animate-pulse text-lg">Harita Verileri Yükleniyor...</div>
            </div>
          )}
          
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md border border-slate-100 z-10">
            <p className="text-sm font-medium text-slate-700">{tooltipContent || "Üzerine Gelin"}</p>
          </div>

          <div className="flex-1 w-full bg-slate-50">
            <ComposableMap 
              projectionConfig={{
                scale: 140,
                rotation: [-11, 0, 0],
              }}
              className="w-full h-full object-cover"
            >
              <ZoomableGroup center={[0, 20]}>
                <Sphere stroke="#cbd5e1" strokeWidth={0.5} />
                <Graticule stroke="#e2e8f0" strokeWidth={0.5} />
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const d = getCountryValue(geo.properties.name);
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={d ? colorScale(d) : "#f1f5f9"}
                          stroke="#cbd5e1"
                          strokeWidth={0.5}
                          style={{
                            default: { outline: "none" },
                            hover: { fill: "#f59e0b", outline: "none", cursor: "pointer" },
                            pressed: { outline: "none" },
                          }}
                          onMouseEnter={() => {
                            const val = getCountryValue(geo.properties.name);
                            setTooltipContent(`${geo.properties.name}: ${formatValue(val)}`);
                          }}
                          onMouseLeave={() => {
                            setTooltipContent("");
                          }}
                        />
                      );
                    })
                  }
                </Geographies>
              </ZoomableGroup>
            </ComposableMap>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(WorldMap);
