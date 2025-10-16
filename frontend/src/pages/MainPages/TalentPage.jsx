import { MapPin, Star, User } from "lucide-react";
import { users } from "../../constants/users";

const TalentPage = () => (
  <div className="p-6">
    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <h2 className="text-2xl font-bold text-gray-900">Salam, Vasif</h2>
      <div className="flex space-x-3">
        <button className="px-5 py-2.5 bg-blue-800 text-white rounded-xl font-medium hover:bg-blue-600 transition">
          İstedad tap
        </button>
        <button className="px-5 py-2.5 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition">
          İş elan paylaş
        </button>
      </div>
    </div>

    {/* Content Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Talent List */}
      <div className="lg:col-span-2 order-2 lg:order-1">
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200 border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            İstedadlar
          </h3>

          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="text-gray-400" size={24} />
                    </div>
                    {user.isOnline && (
                      <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>
                    )}
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 truncate">
                      {user.name}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">{user.title}</p>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-x-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center">
                        <MapPin size={14} className="mr-1" />
                        {user.location}
                      </span>
                      <span className="flex items-center">
                        <Star size={14} className="mr-1 text-yellow-400" />
                        {user.rating} ({user.reviews})
                      </span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {user.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="order-1 lg:order-2">
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200 border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Son Aktivliklər
          </h3>
          <div className="bg-gray-50 h-32 rounded-xl flex items-center justify-center">
            <span className="text-gray-500 text-sm">
              Burada aktivlik görünəcək
            </span>
          </div>
        </div>
      </aside>
    </div>
  </div>
);

export default TalentPage;
