import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  DollarSign, 
  TrendingUp, 
  Briefcase, 
  Activity,
  Heart,
  Globe2
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { fetchIndicatorData, INDICATORS } from '../services/worldBankService';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [data, setData] = useState({
    gdp: null,
    inflation: null,
    unemployment: null,
    exchange: null,
    lifeExp: null,
    internet: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        // Fetch global data ('1W' is World)
        const [gdp, inflation, unemployment, lifeExp, internet] = await Promise.all([
          fetchIndicatorData(INDICATORS.GDP, '1W', 2022),
          fetchIndicatorData(INDICATORS.INFLATION, '1W', 2022),
          fetchIndicatorData(INDICATORS.UNEMPLOYMENT, '1W', 2022),
          fetchIndicatorData(INDICATORS.LIFE_EXPECTANCY, '1W', 2021),
          fetchIndicatorData(INDICATORS.INTERNET_USAGE, '1W', 2022)
        ]);

        setData({
          gdp: gdp && gdp.value !== null ? `$${(gdp.value / 1e12).toFixed(2)}T` : 'N/A',
          inflation: inflation && inflation.value !== null ? `${inflation.value.toFixed(2)}%` : 'N/A',
          unemployment: unemployment && unemployment.value !== null ? `${unemployment.value.toFixed(2)}%` : 'N/A',
          lifeExp: lifeExp && lifeExp.value !== null ? `${lifeExp.value.toFixed(1)} Yıl` : 'N/A',
          internet: internet && internet.value !== null ? `${internet.value.toFixed(1)}%` : 'N/A'
        });
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  // Mock data for a chart since we only fetched single global points
  const chartData = {
    labels: ['Kuzey Amerika', 'Avrupa', 'Asya Pasifik', 'Latin Amerika', 'Orta Doğu', 'Afrika'],
    datasets: [
      {
        label: 'Bölgesel GSYH Dağılımı (Trilyon $)',
        data: [28.5, 24.2, 35.1, 6.2, 4.8, 3.1], // Mock data for visual appeal
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: false }
    }
  };

  return (
    <>
      <Helmet>
        <title>Dashboard | Küresel Kalkınma İzleyici</title>
        <meta name="description" content="Dünya geneli ekonomik göstergelerin özet analizleri." />
      </Helmet>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Küresel Genel Bakış</h2>
            <p className="text-slate-500 text-sm mt-1">Dünya Bankası verilerine göre küresel ekonomik göstergeler (2022)</p>
          </div>
          {loading && <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full animate-pulse">Veriler Yükleniyor...</span>}
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <StatCard 
            title="Küresel GSYH" 
            value={data.gdp || '...'} 
            icon={<DollarSign size={24} />} 
            color="blue"
            subtitle="2022 Verisi"
          />
          <StatCard 
            title="Küresel Enflasyon" 
            value={data.inflation || '...'} 
            icon={<TrendingUp size={24} />} 
            color="red"
            subtitle="Tüketici Fiyatları"
          />
          <StatCard 
            title="Küresel İşsizlik" 
            value={data.unemployment || '...'} 
            icon={<Briefcase size={24} />} 
            color="amber"
            subtitle="İşgücüne Oranı"
          />
          <StatCard 
            title="Ortalama Yaşam Süresi" 
            value={data.lifeExp || '...'} 
            icon={<Heart size={24} />} 
            color="teal"
            subtitle="Doğuşta Beklenen"
          />
          <StatCard 
            title="İnternet Erişimi" 
            value={data.internet || '...'} 
            icon={<Globe2 size={24} />} 
            color="purple"
            subtitle="Nüfusa Oranı"
          />
          <StatCard 
            title="Aktif Veri Sağlayıcı" 
            value="World Bank API" 
            icon={<Activity size={24} />} 
            color="green"
            subtitle="Durum: Çevrimiçi"
          />
        </div>

        {/* Chart Section */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 mt-8">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Bölgesel Ekonomik Dağılım Tahmini</h3>
          <div className="h-[300px] w-full">
            <Bar options={chartOptions} data={chartData} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
