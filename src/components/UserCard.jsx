import React from 'react';

const UserCard = ({ userData, onClose }) => {
  const formatValue = (key, value) => {
    if (key === 'terms') {
      return value ? 'Yes' : 'No';
    }
    if (key === 'password' || key === 'confirmPassword') {
      return '••••••••';
    }
    return value;
  };

  const getFieldIcon = (key) => {
    const icons = {
      firstName: '👤',
      lastName: '👤',
      email: '📧',
      username: '👤',
      phone: '📞',
      age: '🎂',
      country: '🌍',
      subject: '📝',
      message: '💬',
      cardNumber: '💳',
      expiryDate: '📅',
      cvv: '🔒',
      cardholderName: '👤',
      zipCode: '📍',
      terms: '✅'
    };
    return icons[key] || '📄';
  };

  const getFieldLabel = (key) => {
    const labels = {
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      username: 'Username',
      phone: 'Phone Number',
      age: 'Age',
      country: 'Country',
      subject: 'Subject',
      message: 'Message',
      cardNumber: 'Card Number',
      expiryDate: 'Expiry Date',
      cvv: 'CVV',
      cardholderName: 'Cardholder Name',
      zipCode: 'ZIP Code',
      terms: 'Terms Accepted'
    };
    return labels[key] || key;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold">Account Created Successfully!</h2>
                <p className="text-blue-100">Your information has been submitted</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(userData).map(([key, value]) => (
              <div key={key} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getFieldIcon(key)}</div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                      {getFieldLabel(key)}
                    </h3>
                    <p className="text-lg font-semibold text-gray-900 mt-1">
                      {formatValue(key, value)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={onClose}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
            >
              Continue
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(JSON.stringify(userData, null, 2));
                alert('Data copied to clipboard!');
              }}
              className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
            >
              Copy Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
