import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../../features/filters/filtersSlice.js';

const Filters = () => {
  const filter = useSelector((state) => state.filters.status);
  const dispatch = useDispatch();

  const options = ['All', 'Completed', 'Pending'];

  return (
    <select
      value={filter}
      onChange={(e) => dispatch(setFilter(e.target.value))}
      className="p-2 border rounded-md border-(--border) bg-(--bg-primary) text-(--text-primary)"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
};

export default Filters;