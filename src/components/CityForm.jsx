import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const CityForm = ({ city, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    countryCode: '',
    district: '',
    population: ''
  });

  useEffect(() => {
    if (city) {
      setFormData(city);
    }
  }, [city]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'id' || name === 'population' ? (value ? parseInt(value, 10) : '') : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="w-full max-w-md border-[3px] border-black p-6 bg-gray-100 rounded-md">
        <h2 className="mb-6">
          {city ? 'Edit City' : 'Add City'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!city && (
            <div>
              <label className="block mb-1">ID</label>
              <input type="number" name="id" value={formData.id} onChange={handleChange} required className="w-full border-[3px] border-black p-2 bg-gray-100 rounded-md" />
            </div>
          )}
          <div>
            <label className="block mb-1">Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border-[3px] border-black p-2 bg-gray-100 rounded-md" />
          </div>
          <div>
            <label className="block mb-1">Country Code</label>
            <input type="text" name="countryCode" value={formData.countryCode} onChange={handleChange} required maxLength="3" className="w-full border-[3px] border-black p-2 bg-gray-100 rounded-md" />
          </div>
          <div>
            <label className="block mb-1">District</label>
            <input type="text" name="district" value={formData.district} onChange={handleChange} required className="w-full border-[3px] border-black p-2 bg-gray-100 rounded-md" />
          </div>
          <div>
            <label className="block mb-1">Population</label>
            <input type="number" name="population" value={formData.population} onChange={handleChange} required className="w-full border-[3px] border-black p-2 bg-gray-100 rounded-md" />
          </div>
          <div className="flex space-x-3">
            <button type="submit" className="flex-1 border-[3px] border-black p-2 bg-gray-100 rounded-md">
              Save
            </button>
            <button type="button" onClick={onCancel} className="flex-1 border-[3px] border-black p-2 bg-gray-100 rounded-md">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

CityForm.propTypes = {
  city: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default CityForm;
