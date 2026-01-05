import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';

const Header = () => {
  return (
    <header className="bg-(--bg-secondary) py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-(--text-primary)">Task Management Dashboard</h1>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;