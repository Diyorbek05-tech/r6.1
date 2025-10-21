import logo from '../../assets/logo.png';

const Header = () => {
  return (
     <nav className="bg-white border-b p-5 border-gray-200" style={{ padding: '1.25rem' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img 
              src={logo} 
              alt="Accountancy Cloud" 
              className="h-8 w-auto"
            />
          </div>

          <div className="hidden md:flex items-center space-x-6 gap-8">
            <a href="#" className="text-gray-700 hover:text-gray-900 text-sm font-medium">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 text-sm font-medium">
              How it works
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 text-sm font-medium">
              What we do
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 text-sm font-medium">
              Who we help
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 text-sm font-medium">
              Resources
            </a>
          </div>

          <div className="flex items-center gap-6">
            <button className="px-4 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
              Login
            </button>
            <button className="px-4 py-1.5 text-sm font-medium text-white bg-black rounded-full hover:bg-gray-800 transition-colors">
              Talk to an Expert
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header