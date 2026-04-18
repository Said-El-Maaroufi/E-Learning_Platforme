import React from 'react';

// Components we will create next




const HomePage = () => {

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            {/* Colonne Texte */}
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-4 fw-bold mb-4">
                Unlock Your Child's <span className="text-primary">Potential</span>
              </h1>
              <p className="lead text-muted mb-5">
                Discover a fun, interactive way to learn Artificial Intelligence, Robotics, and Memory Skills. Built for future innovators.
              </p>
              
              <div className="hero-stats d-flex flex-wrap gap-3">
                <div className="badge bg-white text-dark shadow-sm p-3 border"> 
                  <i className="bi bi-book me-2"></i>100+ Lessons
                </div>
                <div className="badge bg-white text-dark shadow-sm p-3 border"> 
                  <i className="bi bi-person-badge me-2"></i>Expert Teachers
                </div>
                <div className="badge bg-white text-dark shadow-sm p-3 border"> 
                  <i className="bi bi-controller me-2"></i>Fun & Interactive
                </div>
              </div>
            </div>

            {/* Colonne Image */}
            <div className="col-lg-6 text-center">
              <div className="hero-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800&h=600" 
                  alt="Kids learning" 
                  className="img-fluid rounded-4 shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
