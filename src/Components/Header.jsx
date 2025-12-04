import React from 'react';

const Header = () => {
  return (
    <header className="bg-header py-12">

      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-almost-white text-4xl font-semibold">
          Trusted by Millions, Built for You
        </h2>
      </div>

      {/* Stats Row */}
      <div className="container mx-auto">
        <div className="flex justify-between items-center text-almost-white">

          {/* Stat 1 */}
          <div className="text-center">
            <p className="text-sm opacity-80">Total Downloads</p>
            <h4 className="text-4xl font-bold">29.6M</h4>
            <p className="text-sm opacity-70">21% more than last month</p>
          </div>

          {/* Stat 2 */}
          <div className="text-center">
            <p className="text-sm opacity-80">Active Users</p>
            <h4 className="text-4xl font-bold">8.4M</h4>
            <p className="text-sm opacity-70">17% more than last month</p>
          </div>

          {/* Stat 3 */}
          <div className="text-center">
            <p className="text-sm opacity-80">Positive Reviews</p>
            <h4 className="text-4xl font-bold">98%</h4>
            <p className="text-sm opacity-70">Rated by real users</p>
          </div>

        </div>
      </div>
      
     
    </header>
    
  );

  
};

export default Header;