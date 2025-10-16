// client/src/pages/applicant/ApplicationForm.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ApplicationForm = () => {
  const [states, setStates] = useState([]);
  const [localGovernments, setLocalGovernments] = useState([]);
  const [formData, setFormData] = useState({
    stateId: '',
    localGovId: '',
    fullName: '',
    phoneNumber: '',
    email: '',
    village: '',
    landmarks: '',
    otherInfo: '',
    traditionalRulerDoc: null
  });
  const [requirements, setRequirements] = useState([]);
  const [specificRequirements, setSpecificRequirements] = useState([]);
  const [documents, setDocuments] = useState({});

  useEffect(() => {
    fetchStates();
  }, []);

  useEffect(() => {
    if (formData.stateId) {
      fetchLocalGovernments(formData.stateId);
    }
  }, [formData.stateId]);

  useEffect(() => {
    if (formData.localGovId) {
      fetchRequirements(formData.localGovId);
    }
  }, [formData.localGovId]);

  const fetchStates = async () => {
    const res = await axios.get('/api/states');
    setStates(res.data);
  };

  const fetchLocalGovernments = async (stateId) => {
    const res = await axios.get(`/api/states/${stateId}/local-governments`);
    setLocalGovernments(res.data);
  };

  const fetchRequirements = async (localGovId) => {
    const generalRes = await axios.get('/api/requirements');
    const specificRes = await axios.get(`/api/requirements/local/${localGovId}`);
    
    setRequirements(generalRes.data);
    setSpecificRequirements(specificRes.data);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e, reqId) => {
    setDocuments({ ...documents, [reqId]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const applicationData = new FormData();
      
      // Add basic form data
      Object.keys(formData).forEach(key => {
        if (key !== 'traditionalRulerDoc') {
          applicationData.append(key, formData[key]);
        }
      });
      
      // Add traditional ruler document
      if (formData.traditionalRulerDoc) {
        applicationData.append('traditionalRulerDoc', formData.traditionalRulerDoc);
      }
      
      // Add specific requirement documents
      Object.keys(documents).forEach(reqId => {
        applicationData.append(`doc_${reqId}`, documents[reqId]);
      });
      
      await axios.post('/api/applications', applicationData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      alert('Application submitted successfully!');
      setFormData({
        stateId: '',
        localGovId: '',
        fullName: '',
        phoneNumber: '',
        email: '',
        village: '',
        landmarks: '',
        otherInfo: '',
        traditionalRulerDoc: null
      });
      setDocuments({});
    } catch (error) {
      console.error(error);
      alert('Error submitting application');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Local Government of Origin Certificate Application</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* State and Local Government Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-2">State *</label>
            <select
              name="stateId"
              value={formData.stateId}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select State</option>
              {states.map(state => (
                <option key={state.id} value={state.id}>{state.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Local Government *</label>
            <select
              name="localGovId"
              value={formData.localGovId}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
              disabled={!formData.stateId}
            >
              <option value="">Select Local Government</option>
              {localGovernments.map(lg => (
                <option key={lg.id} value={lg.id}>{lg.name} {lg.isLCDA ? '(LCDA)' : ''}</option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Personal Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Phone Number *</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
        </div>
        
        {/* Village Information */}
        <div>
          <label className="block text-gray-700 mb-2">Village *</label>
          <input
            type="text"
            name="village"
            value={formData.village}
            onChange={handleInputChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        
        <div>
          <label className="block text-gray-700 mb-2">Landmarks in your Village *</label>
          <textarea
            name="landmarks"
            value={formData.landmarks}
            onChange={handleInputChange}
            className="w-full p-2 border rounded"
            rows="3"
            required
          />
        </div>
        
        <div>
          <label className="block text-gray-700 mb-2">Other Information</label>
          <textarea
            name="otherInfo"
            value={formData.otherInfo}
            onChange={handleInputChange}
            className="w-full p-2 border rounded"
            rows="3"
          />
        </div>
        
        {/* Documents */}
        <div>
          <label className="block text-gray-700 mb-2">Document from Traditional Ruler *</label>
          <input
            type="file"
            onChange={(e) => setFormData({...formData, traditionalRulerDoc: e.target.files[0]})}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        
        {/* Specific Requirements */}
        {specificRequirements.length > 0 && (
          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold mb-4">Additional Requirements</h2>
            {specificRequirements.map(req => (
              <div key={req.id} className="mb-4">
                <label className="block text-gray-700 mb-2">
                  {req.name} {req.isMandatory && <span className="text-red-500">*</span>}
                </label>
                <input
                  type="file"
                  onChange={(e) => handleFileChange(e, req.id)}
                  className="w-full p-2 border rounded"
                  required={req.isMandatory}
                />
                {req.description && (
                  <p className="text-sm text-gray-500 mt-1">{req.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
        
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default ApplicationForm;