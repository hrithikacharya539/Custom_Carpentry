import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { CheckCircle } from 'lucide-react';

export default function Bookings() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addBooking } = useBookings();
  
  const initialService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: initialService,
    date: '',
    details: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.serviceType) newErrors.serviceType = 'Please select a service type';
    if (!formData.date) newErrors.date = 'Preferred date is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addBooking(formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex flex-col justify-center items-center px-4">
        <div className="bg-white p-10 rounded-xl shadow-lg border-t-8 border-teal text-center max-w-lg w-full">
          <CheckCircle className="h-16 w-16 text-teal mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-charcoal-dark mb-4">Request Submitted!</h2>
          <p className="text-lg text-charcoal-light mb-8">
            Thank you, {formData.name}. Your booking request for <span className="font-semibold text-wood-900">{formData.serviceType}</span> is currently <span className="font-semibold text-gold">Pending</span>. We will contact you shortly to confirm the details.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="w-full py-3 bg-wood-900 text-cream rounded-md hover:bg-wood-700 transition"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-wood-100">
        <div className="bg-wood-900 px-8 py-10 text-center">
          <h1 className="text-3xl font-extrabold text-gold mb-2">Book a Consultation</h1>
          <p className="text-wood-100">Fill out the form below to begin your custom carpentry journey.</p>
        </div>
        
        <div className="p-8 sm:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal-dark">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`mt-1 block w-full rounded-md shadow-sm py-2 px-3 border ${errors.name ? 'border-red-300 focus:ring-red-500' : 'border-wood-300 focus:ring-teal focus:border-teal'} outline-none focus:ring-1`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-dark">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`mt-1 block w-full rounded-md shadow-sm py-2 px-3 border ${errors.email ? 'border-red-300 focus:ring-red-500' : 'border-wood-300 focus:ring-teal focus:border-teal'} outline-none focus:ring-1`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal-dark">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`mt-1 block w-full rounded-md shadow-sm py-2 px-3 border ${errors.phone ? 'border-red-300 focus:ring-red-500' : 'border-wood-300 focus:ring-teal focus:border-teal'} outline-none focus:ring-1`}
                  placeholder="(555) 123-4567"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-dark">Service Type *</label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className={`mt-1 block w-full rounded-md shadow-sm py-2 px-3 border ${errors.serviceType ? 'border-red-300 focus:ring-red-500' : 'border-wood-300 focus:ring-teal focus:border-teal'} outline-none focus:ring-1`}
                >
                  <option value="">Select a service</option>
                  <option value="Custom Furniture">Custom Furniture</option>
                  <option value="Architectural Woodwork">Architectural Woodwork</option>
                  <option value="Modern Cabinetry">Modern Cabinetry</option>
                  <option value="General Consultation">General Consultation</option>
                </select>
                {errors.serviceType && <p className="mt-1 text-xs text-red-500">{errors.serviceType}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal-dark">Preferred Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md shadow-sm py-2 px-3 border ${errors.date ? 'border-red-300 focus:ring-red-500' : 'border-wood-300 focus:ring-teal focus:border-teal'} outline-none focus:ring-1`}
              />
              {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal-dark">Project Details (Optional)</label>
              <textarea
                name="details"
                rows="4"
                value={formData.details}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md shadow-sm py-2 px-3 border border-wood-300 focus:ring-teal focus:border-teal outline-none focus:ring-1"
                placeholder="Tell us a bit about what you're looking for..."
              ></textarea>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-wood-900 bg-gold hover:bg-gold-hover transition-colors"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
