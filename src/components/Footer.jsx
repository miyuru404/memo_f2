import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 px-4 lg:px-8">
        {/* About Us Section */}
        <div>
          <h3 className="text-2xl font-bold text-blue-500 mb-4">SLT Mobitel</h3>
          <p className="text-gray-400">
            SLT Mobitel is the National Telecommunication Services Provider of Sri Lanka, offering innovative and comprehensive solutions for individuals and businesses.
          </p>
          <p className="mt-4 text-gray-400">
            Our Internship Management System helps aspiring professionals achieve their goals through structured learning experiences.
          </p>
        </div>

        {/* Quick Links Section */}
        <div>
          <h3 className="font-bold text-lg mb-4 underline decoration-blue-500">Quick Links</h3>
          <ul className="space-y-3 text-gray-300">
            <li>About Us</li>
            <li>Our Services</li>
            <li>Careers</li>
            <li>Contact Us</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* Intern Services Section */}
        <div>
          <h3 className="font-bold text-lg mb-4 underline decoration-blue-500">Intern Services</h3>
          <ul className="space-y-3 text-gray-300">
            <li>Internship Opportunities</li>
            <li>Training Programs</li>
            <li>Certification Support</li>
            <li>Mentorship Programs</li>
            <li>Career Guidance</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="font-bold text-lg mb-4 underline decoration-blue-500">Contact Us</h3>
          <p className="text-gray-300">
            <strong>Address:</strong>
            <br />
            No: 108, W.A.D. Ramanayake Mawatha, Colombo 02, Sri Lanka.
          </p>
          <p className="text-gray-300 mt-3">
            <strong>Phone:</strong> +94 112 334 455 | +94 112 667 888
          </p>
          <p className="text-gray-300 mt-1">
            <strong>Email:</strong> internship@sltmobitel.lk
          </p>
          <p className="text-gray-300 mt-1">
            <strong>Support Hours:</strong> Mon - Fri, 8:00 AM - 5:00 PM
          </p>
        </div>

        {/* Social Media Links */}
        <div>
          <h3 className="font-bold text-lg mb-4 underline decoration-blue-500">Follow Us</h3>
          <ul className="flex space-x-4">
            <li>
              <a
                href="https://facebook.com"
                className="text-gray-300 hover:text-blue-500"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f text-2xl"></i>
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                className="text-gray-300 hover:text-blue-500"
                aria-label="Twitter"
              >
                <i className="fab fa-twitter text-2xl"></i>
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com"
                className="text-gray-300 hover:text-blue-500"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin text-2xl"></i>
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com"
                className="text-gray-300 hover:text-blue-500"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram text-2xl"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-12 border-t border-gray-700 pt-8 text-center">
        <p className="text-gray-500">
          &copy; {new Date().getFullYear()} SLT Mobitel Internship Management System. All Rights Reserved.
        </p>
        <p className="text-gray-500 mt-2">
          Powered by <span className="text-blue-500 font-bold">SLT Java Team</span>
        </p>
        <p className="text-gray-500 mt-2">
          <a href="/terms" className="hover:underline">
            Terms & Conditions
          </a>{" "}
          |{" "}
          <a href="/privacy" className="hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
