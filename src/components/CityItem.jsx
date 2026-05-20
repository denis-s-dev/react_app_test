import PropTypes from 'prop-types';

const CityItem = ({ city, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col justify-between border-[3px] border-black p-4 bg-gray-100 rounded-md">
      <div>
        <h3 className="mb-2">{city.name}</h3>
        <div className="space-y-1">
          <p><span>ID:</span> {city.id}</p>
          <p><span>Country Code:</span> {city.countryCode}</p>
          <p><span>District:</span> {city.district}</p>
          <p><span>Population:</span> {city.population ? city.population.toLocaleString() : 'N/A'}</p>
        </div>
      </div>
      <div className="mt-6 flex space-x-3">
        <button 
          onClick={() => onEdit(city)}
          className="flex-1 border-[3px] border-black p-2 bg-gray-100 rounded-md"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(city.id)}
          className="flex-1 border-[3px] border-black p-2 bg-gray-100 rounded-md"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

CityItem.propTypes = {
  city: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string,
    countryCode: PropTypes.string,
    district: PropTypes.string,
    population: PropTypes.number,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default CityItem;
