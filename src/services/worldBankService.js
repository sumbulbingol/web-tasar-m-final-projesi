import axios from 'axios';

const BASE_URL = 'https://api.worldbank.org/v2';

export const INDICATORS = {
  GDP: 'NY.GDP.MKTP.CD', // GSYH (current US$)
  INFLATION: 'FP.CPI.TOTL.ZG', // Enflasyon (%)
  UNEMPLOYMENT: 'SL.UEM.TOTL.ZS', // İşsizlik (%)
  EXCHANGE_RATE: 'PA.NUS.FCRF', // Kur (Local to US$)
  LIFE_EXPECTANCY: 'SP.DYN.LE00.IN', // Yaşam Süresi
  INTERNET_USAGE: 'IT.NET.USER.ZS' // İnternet Kullanımı (%)
};

/**
 * Fetch data for a specific indicator and country
 * @param {string} indicatorCode - World Bank indicator code
 * @param {string} countryCode - 2 or 3 letter country code (default: '1W' for World)
 * @param {number} date - Year to fetch data for (default: 2022)
 */
export const fetchIndicatorData = async (indicatorCode, countryCode = '1W', date = 2022) => {
  try {
    const response = await axios.get(`${BASE_URL}/country/${countryCode}/indicator/${indicatorCode}`, {
      params: {
        format: 'json',
        date: date,
        per_page: 1
      }
    });
    
    if (response.data && response.data[1] && response.data[1].length > 0) {
      return response.data[1][0];
    }
    return null;
  } catch (error) {
    console.error(`Error fetching ${indicatorCode} for ${countryCode}:`, error);
    return null;
  }
};

/**
 * Fetch multiple indicators for multiple countries to populate DataTables
 * We fetch the latest available data (usually around 2022/2021)
 * @param {Array} countryCodes - List of country codes
 * @param {Array} indicatorCodes - List of indicator codes
 */
export const fetchCountriesData = async (countryCodes = ['USA', 'CHN', 'JPN', 'DEU', 'GBR', 'FRA', 'IND', 'ITA', 'BRA', 'CAN', 'TUR'], year = 2022) => {
  const dataMap = {};
  
  // Initialize map
  countryCodes.forEach(code => {
    dataMap[code] = { id: code, country: '', code: code };
  });

  // Fetch for each indicator
  for (const [key, indicatorCode] of Object.entries(INDICATORS)) {
    try {
      // API allows multiple countries separated by semi-colon
      const countriesQuery = countryCodes.join(';');
      const response = await axios.get(`${BASE_URL}/country/${countriesQuery}/indicator/${indicatorCode}`, {
        params: {
          format: 'json',
          date: year,
          per_page: 100
        }
      });

      if (response.data && response.data[1]) {
        response.data[1].forEach(item => {
          if (dataMap[item.countryiso3code]) {
            dataMap[item.countryiso3code][key] = item.value;
            dataMap[item.countryiso3code].country = item.country.value;
          }
        });
      }
    } catch (error) {
      console.error(`Error fetching batch data for ${key}:`, error);
    }
  }

  // Convert map to array
  return Object.values(dataMap).filter(item => item.country !== '');
};
