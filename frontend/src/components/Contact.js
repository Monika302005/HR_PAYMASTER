import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaArrowUp } from 'react-icons/fa';
import Navbar from './Navbar';
import Footer from './Footer';

const Contact = () => {
  const [selectedForm, setSelectedForm] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    let apiUrl = '';

    switch (selectedForm) {
      case 'enquiry':
        apiUrl = 'http://localhost:8000/enquiry/submit';
        break;
      case 'complaint':
        apiUrl = 'http://localhost:8000/complaint/submit';
        break;
      case 'feedback':
        apiUrl = 'http://localhost:8000/feedback/submit';
        break;
      default:
        return;
    }

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', 
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert('Form submitted successfully!');
        e.target.reset(); 
      } else {
        const errorText = await response.text();
        alert(`Error submitting the form: ${errorText}`);
      }
    } catch (error) {
      // console.error('Error submitting form:', error);
      alert('Error submitting the form');
    }
  };

  const renderForm = () => {
    if (!selectedForm) {
      return (
        <div className="text-center py-5">
          <h4>Please select a form according to your query</h4>
          <FaArrowUp size={50} color="red" className="mt-3" />
        </div>
      );
    }

    return (
      <div className="d-flex justify-content-center mb-5">
        <div className="form-container w-75 p-4 pb-4 bg-light rounded shadow-sm">
          {selectedForm === 'enquiry' && <h3 className="text-center mb-4"><span style={{ color: 'red' }}>General</span> Enquiry</h3>}
          {selectedForm === 'complaint' && <h3 className="text-center mb-4"><span style={{ color: 'red' }}>Complaint</span> Form</h3>}
          {selectedForm === 'feedback' && <h3 className="text-center mb-4"><span style={{ color: 'red' }}>Feedback</span> Form</h3>}

          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label>Name</label>
              <input type="text" name="name" className="form-control" placeholder="Enter your name" required />
            </div>

            <div className="form-group mb-3">
              <label>Email</label>
              <input type="email" name="email" className="form-control" placeholder="Enter your email" required />
            </div>

            {(selectedForm === 'enquiry' || selectedForm === 'complaint') && (
              <div className="form-group mb-3">
                <label>Product Code</label>
                <input type="text" name="productCode" className="form-control" placeholder="Enter product code" />
              </div>
            )}

            {selectedForm === 'enquiry' && (
              <div className="form-group mb-3">
                <label>Query</label>
                <textarea name="query" className="form-control" rows="4" placeholder="Enter your query" required></textarea>
              </div>
            )}

            {selectedForm === 'complaint' && (
              <div className="form-group mb-3">
                <label>Complaint</label>
                <textarea name="complaint" className="form-control" rows="4" placeholder="Enter your complaint" required></textarea>
              </div>
            )}

            {selectedForm === 'feedback' && (
              <div className="form-group mb-3">
                <label>Feedback</label>
                <textarea name="feedback" className="form-control" rows="4" placeholder="Enter your feedback" required></textarea>
              </div>
            )}

            {/* <div className="form-group mb-4">
              <label>Attachment &nbsp;</label>
              <input type="file" name="attachment" className="form-control-file" />
            </div> */}

            <button type="submit" className="btn btn-primary w-100">Submit</button>
          </form>
        </div>
      </div>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '7%' }}>
        <div className="row mt-5 mb-4 text-center">
          <div
            className="col-md-4"
            onClick={() => setSelectedForm('enquiry')}
            style={{ cursor: 'pointer' }}
          >
            <div className={`card ${selectedForm === 'enquiry' ? 'bg-danger text-white' : ''}`} style={{ padding: '20px', borderRadius: '10px', margin: '10px' }}>
              <h5>General Enquiry</h5>
            </div>
          </div>
          <div
            className="col-md-4"
            onClick={() => setSelectedForm('complaint')}
            style={{ cursor: 'pointer' }}
          >
            <div className={`card ${selectedForm === 'complaint' ? 'bg-danger text-white' : ''}`} style={{ padding: '20px', borderRadius: '10px', margin: '10px' }}>
              <h5>Complaint</h5>
            </div>
          </div>
          <div
            className="col-md-4"
            onClick={() => setSelectedForm('feedback')}
            style={{ cursor: 'pointer' }}
          >
            <div className={`card ${selectedForm === 'feedback' ? 'bg-danger text-white' : ''}`} style={{ padding: '20px', borderRadius: '10px', margin: '10px' }}>
              <h5>Feedback</h5>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-12">
            {renderForm()}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
