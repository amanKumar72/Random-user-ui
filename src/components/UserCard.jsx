import { useState } from 'preact/hooks';

export function UserCard({ user }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover-lift user-card-enter border border-sage-100">
      <div className="relative">
        {!imageError ? (
          <img
            src={user.picture.large}
            alt={`${user.name.first} ${user.name.last}`}
            className="w-full h-48 object-cover"
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-48 bg-sage-100 flex items-center justify-center">
            <span className="text-sage-500">No Image Available</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <span className="bg-sage-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
            {user.nat}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center mb-4">
          <div className="w-14 h-14 rounded-full bg-sage-100 flex items-center justify-center mr-3 border-2 border-sage-200">
            <span className="text-sage-600 font-semibold text-lg">
              {user.name.first[0]}{user.name.last[0]}
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-dark mb-1">
              {user.name.title} {user.name.first} {user.name.last}
            </h3>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              user.gender === 'male' 
                ? 'bg-sage-100 text-sage-700' 
                : 'bg-pink-100 text-pink-700'
            }`}>
              {user.gender}
            </span>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center text-sage-600">
            <svg className="w-4 h-4 mr-3 text-sage-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="truncate">{user.email}</span>
          </div>

          <div className="flex items-center text-sage-600">
            <svg className="w-4 h-4 mr-3 text-sage-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>{user.phone}</span>
          </div>

          <div className="flex items-center text-sage-600">
            <svg className="w-4 h-4 mr-3 text-sage-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">
              {user.location.city}, {user.location.country}
            </span>
          </div>

          <div className="flex items-center text-sage-600">
            <svg className="w-4 h-4 mr-3 text-sage-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Age: {user.dob.age}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-sage-100">
          <div className="flex justify-between text-xs text-sage-500">
            <span>Joined: {formatDate(user.registered.date)}</span>
            <span>@{user.login.username}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
