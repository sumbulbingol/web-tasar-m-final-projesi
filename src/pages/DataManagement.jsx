import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ReactDataTable from 'react-data-table-component';
const DataTable = ReactDataTable.default || ReactDataTable;
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import { fetchCountriesData } from '../services/worldBankService';

/**
 * DataManagement Component for simulating CRUD operations with World Bank Data
 */
const DataManagement = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [currentRecord, setCurrentRecord] = useState({
    id: '', country: '', GDP: '', INFLATION: '', UNEMPLOYMENT: '', LIFE_EXPECTANCY: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    // Fetch a base set of countries
    const countries = ['USA', 'CHN', 'JPN', 'DEU', 'GBR', 'FRA', 'IND', 'TUR', 'BRA', 'CAN'];
    const result = await fetchCountriesData(countries, 2022);
    setData(result);
    setLoading(false);
  };

  // DataTable Columns
  const columns = [
    {
      name: 'Ülke Kodu',
      selector: row => row.id,
      sortable: true,
      width: '100px',
    },
    {
      name: 'Ülke Adı',
      selector: row => row.country,
      sortable: true,
    },
    {
      name: 'GSYH (Trilyon $)',
      selector: row => row.GDP,
      sortable: true,
      format: row => (row.GDP !== null && row.GDP !== undefined) ? `$${(row.GDP / 1e12).toFixed(2)}T` : '-',
    },
    {
      name: 'Enflasyon (%)',
      selector: row => row.INFLATION,
      sortable: true,
      format: row => (row.INFLATION !== null && row.INFLATION !== undefined) ? `${row.INFLATION.toFixed(2)}%` : '-',
    },
    {
      name: 'İşsizlik (%)',
      selector: row => row.UNEMPLOYMENT,
      sortable: true,
      format: row => (row.UNEMPLOYMENT !== null && row.UNEMPLOYMENT !== undefined) ? `${row.UNEMPLOYMENT.toFixed(2)}%` : '-',
    },
    {
      name: 'İşlemler',
      cell: row => (
        <div className="flex space-x-2">
          <button 
            onClick={() => handleEdit(row)} 
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            title="Düzenle"
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => handleDelete(row.id)} 
            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
            title="Sil"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  // Search Filter
  const filteredData = data.filter(
    item => (item.country || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
            (item.id || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  // CRUD Handlers
  const handleAdd = () => {
    setModalMode('add');
    setCurrentRecord({ id: '', country: '', GDP: '', INFLATION: '', UNEMPLOYMENT: '', LIFE_EXPECTANCY: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (row) => {
    setModalMode('edit');
    setCurrentRecord({ ...row });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Bu kaydı silmek istediğinize emin misiniz? (Not: Bu işlem API'de değişiklik yapmaz, sadece arayüzde simüle edilir.)")) {
      setData(data.filter(item => item.id !== id));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (modalMode === 'add') {
      // Simulate adding a new record
      const newRecord = {
        ...currentRecord,
        id: currentRecord.id.toUpperCase(),
        GDP: parseFloat(currentRecord.GDP) || 0,
        INFLATION: parseFloat(currentRecord.INFLATION) || 0,
        UNEMPLOYMENT: parseFloat(currentRecord.UNEMPLOYMENT) || 0,
      };
      setData([...data, newRecord]);
    } else {
      // Simulate updating
      setData(data.map(item => item.id === currentRecord.id ? {
        ...currentRecord,
        GDP: parseFloat(currentRecord.GDP) || item.GDP,
        INFLATION: parseFloat(currentRecord.INFLATION) || item.INFLATION,
        UNEMPLOYMENT: parseFloat(currentRecord.UNEMPLOYMENT) || item.UNEMPLOYMENT,
      } : item));
    }
    setIsModalOpen(false);
  };

  const customStyles = {
    headRow: {
      style: {
        backgroundColor: '#f8fafc',
        borderBottomColor: '#e2e8f0',
        fontWeight: '600',
        color: '#475569',
      },
    },
    rows: {
      style: {
        fontSize: '14px',
        color: '#334155',
        '&:hover': {
          backgroundColor: '#f1f5f9',
        },
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Veri Yönetimi | Küresel Kalkınma İzleyici</title>
        <meta name="description" content="Ülke verilerini düzenleyin, ekleyin veya silin." />
      </Helmet>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Veri Yönetimi</h2>
            <p className="text-slate-500 text-sm mt-1">Ülke ekonomik verileri üzerinde (simüle edilmiş) CRUD işlemleri.</p>
          </div>
          <button 
            onClick={handleAdd}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/30 font-medium"
          >
            <Plus size={18} className="mr-2" /> Yeni Kayıt Ekle
          </button>
        </div>

        {/* Data Table Section */}
        <div className="bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden p-4">
          <div className="flex justify-end mb-4">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Ülke ara..."
                className="w-full pl-4 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <DataTable
            columns={columns}
            data={filteredData}
            progressPending={loading}
            progressComponent={<div className="p-8 text-blue-600">Veriler yükleniyor...</div>}
            pagination
            responsive
            customStyles={customStyles}
            noDataComponent={<div className="p-8 text-slate-500">Gösterilecek veri bulunamadı.</div>}
          />
        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">
                  {modalMode === 'add' ? 'Yeni Ülke Verisi Ekle' : `${currentRecord.country} Verisini Düzenle`}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Ülke Kodu</label>
                    <input 
                      type="text" 
                      required
                      disabled={modalMode === 'edit'}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-slate-100 disabled:text-slate-500"
                      value={currentRecord.id}
                      onChange={e => setCurrentRecord({...currentRecord, id: e.target.value})}
                      placeholder="Örn: USA"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Ülke Adı</label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={currentRecord.country}
                      onChange={e => setCurrentRecord({...currentRecord, country: e.target.value})}
                      placeholder="Örn: United States"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">GSYH (Milyar $ cinsinden)</label>
                  <input 
                    type="number" 
                    step="any"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={currentRecord.GDP ? (currentRecord.GDP / 1e9).toFixed(0) : ''}
                    onChange={e => setCurrentRecord({...currentRecord, GDP: e.target.value * 1e9})}
                  />
                  <p className="text-xs text-slate-500 mt-1">Gerçek değer: {currentRecord.GDP || 0}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Enflasyon (%)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={currentRecord.INFLATION || ''}
                      onChange={e => setCurrentRecord({...currentRecord, INFLATION: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">İşsizlik (%)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={currentRecord.UNEMPLOYMENT || ''}
                      onChange={e => setCurrentRecord({...currentRecord, UNEMPLOYMENT: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-6">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors font-medium"
                  >
                    İptal
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/30 font-medium"
                  >
                    Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DataManagement;
