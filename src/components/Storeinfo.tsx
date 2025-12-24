import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function StoreInfo() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Store Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <MapPin className="text-red-600" size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2 text-gray-800">Location</h4>
            <p className="text-gray-600">
              123 Main Street<br />
              Springfield, ST 12345
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="text-red-600" size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2 text-gray-800">Hours</h4>
            <p className="text-gray-600">
              Mon-Sat: 7:00 AM - 10:00 PM<br />
              Sunday: 8:00 AM - 9:00 PM
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Phone className="text-red-600" size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2 text-gray-800">Phone</h4>
            <p className="text-gray-600">
              (555) 123-4567<br />
              Customer Service
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Mail className="text-red-600" size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2 text-gray-800">Email</h4>
            <p className="text-gray-600">
              support@shoprite.com<br />
              24/7 Support
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
