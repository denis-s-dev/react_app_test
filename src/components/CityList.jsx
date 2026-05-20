import { useState, useEffect } from 'react';
import { getCities, deleteCity, createCity, updateCity } from '../services/api';
import CityItem from './CityItem';
import CityForm from './CityForm';

const CityList = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCity, setEditingCity] = useState(null);

  const fetchCities = async () => {
    try {
      setLoading(true);
      const data = await getCities();
      setCities(data);
      setError(null);
    } catch (err) {
      setError('Could not connect to the API');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this city?')) {
      try {
        await deleteCity(id);
        setCities(cities.filter(c => c.id !== id));
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleEdit = (city) => {
    setEditingCity(city);
    setIsFormOpen(true);
  };

  const handleAdd = () => {
    setEditingCity(null);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (cityData) => {
    try {
      if (editingCity) {
        await updateCity(editingCity.id, cityData);
        setCities(cities.map(c => c.id === editingCity.id ? cityData : c));
      } else {
        await createCity(cityData);
        setCities([...cities, cityData]);
      }
      setIsFormOpen(false);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12">
        <h1 className="mb-6 md:mb-0">
          World Cities
        </h1>
        <button
          onClick={handleAdd}
          className="border-[3px] border-black p-2 bg-gray-100 rounded-md"
        >
          + Add New City
        </button>
      </div>

      {error && (
        <div className="mb-8 border-[3px] border-black p-4 bg-gray-100 rounded-md">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div>Loading...</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {cities.map(city => (
            <CityItem
              key={city.id}
              city={city}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {isFormOpen && (
        <CityForm
          city={editingCity}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
};

export default CityList;
