import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ContactInformation() {
  const navigate = useNavigate();
  const [contactData, setContactData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (contactData.firstname && contactData.lastname && contactData.email && contactData.phone) {
      localStorage.setItem('contactData', JSON.stringify(contactData)); 
      navigate('/shipmentinformation');
    } else {
      alert('Please fill in all required fields.');
    }
  };

  useEffect(() => {
    const currentPath = location.pathname;
    const menuLinks = document.querySelectorAll('.link a');

    menuLinks.forEach((link) => {
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }, [location]);

  return (
    <div>
      <nav className='title-nav'>
        <h1>OfficeChairs</h1>
        <Link to="/cart">Cart</Link>
      </nav>
      <nav className='link'>
        <ul>
          <li><Link to="/cart">Cart</Link></li> 
          <li><Link to="/contactinformation">Contact Information</Link></li>
          <li><Link to="/shipmentinformation">Shipment Information</Link></li>
        </ul>
      </nav>
      <h5 className='contact-inf'>Contact information</h5>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="firstname">First name*</label>
          <input type="text" id="firstname" name="firstname" placeholder="Enter your first name" value={contactData.firstname} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="lastname">Last name*</label>
          <input type="text" id="lastname" name="lastname" placeholder="Enter your last name" value={contactData.lastname} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="email">Email*</label>
          <input type="email" id="email" name="email" placeholder="Enter your email" value={contactData.email} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="phone">Phone*</label>
          <input type="tel" id="phone" name="phone" placeholder="Enter your phone" value={contactData.phone} onChange={handleChange} required />
        </div>
        <button className='submit' type='submit'>Next step</button>
      </form>
    </div>
  );
}

export default ContactInformation;
