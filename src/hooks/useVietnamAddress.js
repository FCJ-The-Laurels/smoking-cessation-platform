import { useState, useEffect } from 'react';
import { VIETNAM_ADDRESS_API } from '../config/api.config';

/**
 * Custom hook để lấy dữ liệu địa chỉ Việt Nam (Tỉnh/Quận/Phường)
 * Sử dụng API miễn phí từ provinces.open-api.vn
 */
export const useVietnamAddress = () => {
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch danh sách tỉnh/thành khi component mount
  useEffect(() => {
    fetchProvinces();
  }, []);

  const fetchProvinces = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(VIETNAM_ADDRESS_API.provinces);
      if (!res.ok) throw new Error('Failed to fetch provinces');
      const data = await res.json();
      setProvinces(data);
    } catch (err) {
      console.error('Fetch provinces error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchDistricts = async (provinceCode) => {
    if (!provinceCode) {
      setDistricts([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await fetch(VIETNAM_ADDRESS_API.districts(provinceCode));
      if (!res.ok) throw new Error('Failed to fetch districts');
      const data = await res.json();
      setDistricts(data.districts || []);
    } catch (err) {
      console.error('Fetch districts error:', err);
      setError(err.message);
      setDistricts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchWards = async (districtCode) => {
    if (!districtCode) {
      setWards([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await fetch(VIETNAM_ADDRESS_API.wards(districtCode));
      if (!res.ok) throw new Error('Failed to fetch wards');
      const data = await res.json();
      setWards(data.wards || []);
    } catch (err) {
      console.error('Fetch wards error:', err);
      setError(err.message);
      setWards([]);
    } finally {
      setLoading(false);
    }
  };

  return {
    provinces,
    districts,
    wards,
    loading,
    error,
    fetchDistricts,
    fetchWards,
  };
};
