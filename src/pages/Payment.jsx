import { ShieldCheck, CreditCard } from 'lucide-react';
import { useBookings } from '../context/BookingContext';

export default function Payment() {
  const { bookings } = useBookings();
  const pendingBookings = bookings.filter(b => b.status === 'Pending');

  return (
    <div className="bg-cream min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-charcoal-dark mb-4">Secure Payment</h1>
          <p className="text-lg text-charcoal-light">
            Review your approved invoices and make secure payments online.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-wood-100 flex flex-col md:flex-row">
          
          {/* Invoice Summary Side */}
          <div className="bg-wood-900 text-cream p-8 md:w-1/2 flex flex-col">
            <h2 className="text-2xl font-bold text-gold mb-6 border-b border-wood-700 pb-4">
              Your Account
            </h2>
            
            {pendingBookings.length > 0 ? (
              <div className="space-y-4 mb-8 flex-grow">
                <p className="text-wood-100 mb-2">You have {pendingBookings.length} pending request(s) waiting for approval before a payment is due.</p>
                {pendingBookings.map((req, idx) => (
                  <div key={idx} className="bg-wood-700 p-4 rounded-md">
                    <p className="font-semibold text-teal-light">{req.serviceType}</p>
                    <p className="text-sm text-wood-300">Requested on: {new Date(req.createdAt).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex-grow flex items-center justify-center p-8 bg-wood-700 rounded-md mb-8">
                <p className="text-center text-wood-300">No pending invoices at this time.</p>
              </div>
            )}

            <div className="mt-auto border-t border-wood-700 pt-6 flex items-center gap-2 text-teal-light">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-sm">256-bit SSL Encryption secure transaction</span>
            </div>
          </div>

          {/* Payment Form Side */}
          <div className="p-8 md:w-1/2 opacity-70 cursor-not-allowed">
            <div className="mb-6 flex items-center gap-3 border-b pb-4">
              <CreditCard className="h-6 w-6 text-charcoal" />
              <h3 className="text-xl font-bold text-charcoal-dark">Payment Details</h3>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-charcoal-dark">Cardholder Name</label>
                <input disabled type="text" className="mt-1 block w-full border-wood-300 bg-gray-100 cursor-not-allowed rounded-md px-3 py-2 shadow-sm" placeholder="Name on card" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-dark">Card Number</label>
                <input disabled type="text" className="mt-1 block w-full border-wood-300 bg-gray-100 cursor-not-allowed rounded-md px-3 py-2 shadow-sm" placeholder="0000 0000 0000 0000" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal-dark">Expiry</label>
                  <input disabled type="text" className="mt-1 block w-full border-wood-300 bg-gray-100 cursor-not-allowed rounded-md px-3 py-2 shadow-sm" placeholder="MM/YY" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-dark">CVC</label>
                  <input disabled type="text" className="mt-1 block w-full border-wood-300 bg-gray-100 cursor-not-allowed rounded-md px-3 py-2 shadow-sm" placeholder="123" />
                </div>
              </div>

              <button disabled className="w-full mt-6 py-3 px-4 rounded-md shadow bg-charcoal-light text-white font-medium cursor-not-allowed">
                Pay Now
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-xs text-teal mt-2">[Demonstration Placeholder Only - Payments Disabled]</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
