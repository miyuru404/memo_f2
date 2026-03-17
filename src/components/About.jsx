import React from "react";

const About = () => {
  return (
    
    <div
      className="flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden"
      id="About"
    >
      {/* Title */}
      <h1 className="text-3xl sm:text-5xl font-bold mb-4 text-center">
        About Us
      </h1>
      <p className="text-gray-700 text-lg italic max-w-2xl text-center mb-8">
        Transforming Connectivity with Excellence
      </p>

      {/* Introduction */}
      <p className="text-gray-600 max-w-3xl text-center mb-10">
        With a legacy of over 165 years, <span className="font-semibold">SLTMobitel</span> has stood as the nation’s premier Information and Communication Technology (ICT) solutions provider. We proudly serve Sri Lanka’s connectivity needs across fixed, mobile, and diversified operational segments, offering innovative ICT solutions that redefine the way we connect, live, and work.
      </p>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start w-full">
        {/* Left Section: Key Stats */}
        <div className="grid grid-cols-2 gap-6 md:gap-10 w-full md:w-1/2 pr-4 mb-8 md:mb-0">
          <div>
            <p className="text-4xl font-bold text-blue-600">10+</p>
            <p className="text-gray-500">Years of Excellence</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-600">12+</p>
            <p className="text-gray-500">Projects Completed</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-600">20+</p>
            <p className="text-gray-500">Mn. Sq. Ft. Delivered</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-600">25+</p>
            <p className="text-gray-500">Ongoing Projects</p>
          </div>
        </div>

        {/* Right Section: Vision and Commitment */}
        <div className="flex flex-col items-center md:items-start md:w-1/2 text-gray-600">
          <h2 className="text-2xl font-bold mb-4 text-blue-600">Our Vision</h2>
          <p className="text-justify mb-6">
            We are driven by a vision to empower Sri Lanka through technology, enabling smarter living and fostering sustainable growth in a rapidly evolving digital landscape.
          </p>

          <h2 className="text-2xl font-bold mb-4 text-blue-600">
            Commitment to Excellence
          </h2>
          <p className="text-justify mb-8">
            SLTMobitel’s steadfast dedication to quality and customer-centricity ensures that every service we provide is tailored to exceed expectations. Our solutions are designed not only to meet today’s needs but to anticipate the demands of tomorrow.
          </p>

          {/* Call to Action */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
