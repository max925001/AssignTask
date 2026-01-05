import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setSearch } from '../../features/filters/filtersSlice.js';

const SearchInput = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    const timeout = setTimeout(() => dispatch(setSearch(query)), 300);
    return () => clearTimeout(timeout);
  }, [query, dispatch]);

  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search tasks..."
      className="p-2 border rounded-md border-(--border) bg-(--bg-primary) text-(--text-primary) w-full sm:w-auto"
    />
  );
};

export default SearchInput;