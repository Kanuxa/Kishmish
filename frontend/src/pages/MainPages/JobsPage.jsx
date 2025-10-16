import { useState } from "react";
import {
  Heart,
  Clock,
  MapPin,
  DollarSign,
  Filter,
  Bookmark,
  Eye,
  CheckCircle,
} from "lucide-react";
import { jobs } from "../../constants/jobs";

const JobsPage = () => {
  const [savedJobs, setSavedJobs] = useState(new Set());
  const [appliedJobs, setAppliedJobs] = useState(new Set());
  const [selectedFilters, setSelectedFilters] = useState({
    fixedPrice: false,
    hourly: false,
    remoteOnly: false,
  });
  const [sortBy, setSortBy] = useState("newest");

  const handleSaveJob = (jobId) => {
    const newSavedJobs = new Set(savedJobs);
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
    } else {
      newSavedJobs.add(jobId);
    }
    setSavedJobs(newSavedJobs);
  };

  const handleApplyJob = (jobId) => {
    if (!appliedJobs.has(jobId)) {
      const newAppliedJobs = new Set(appliedJobs);
      newAppliedJobs.add(jobId);
      setAppliedJobs(newAppliedJobs);
    }
  };

  const handleFilterChange = (filterName) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }));
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const jobDate = new Date(date);
    const diffInHours = Math.floor((now - jobDate) / (1000 * 60 * 60));

    if (diffInHours < 1) return "Az əvvəl";
    if (diffInHours < 24) return `${diffInHours} saat əvvəl`;
    return `${Math.floor(diffInHours / 24)} gün əvvəl`;
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">İş İmkanları</h1>
          <p className="text-gray-600 mt-1">{jobs.length} aktiv iş elanı</p>
        </div>

        {/* Sort and Filter Controls */}
        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="newest">Ən yeni</option>
            <option value="oldest">Ən köhnə</option>
            <option value="budget-high">Ən yüksək büdcə</option>
            <option value="budget-low">Ən aşağı büdcə</option>
          </select>

          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700">
            <Filter size={16} />
            <span className="hidden md:inline">Filter</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Jobs List */}
        <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
          {jobs.map((job) => {
            const isSaved = savedJobs.has(job.id);
            const isApplied = appliedJobs.has(job.id);

            return (
              <article
                key={job.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 transition-all duration-200 group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 pr-4">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-green-500 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {getTimeAgo(job.createdAt || new Date())}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        23 baxış
                      </span>
                      {job.location && (
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {job.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleSaveJob(job.id)}
                    aria-label={isSaved ? "Remove from saved" : "Save job"}
                    className={`p-2 rounded-full transition-all duration-200 ${
                      isSaved
                        ? "bg-red-50 text-red-500"
                        : "hover:bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Heart
                      size={20}
                      className={`transition-transform duration-200 ${
                        isSaved
                          ? "fill-current scale-110"
                          : "group-hover:scale-110"
                      }`}
                    />
                  </button>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                  {job.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center gap-1 font-semibold text-green-500">
                      <DollarSign size={16} />
                      {job.budget}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-600">{job.type}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-600">5 təklif</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isApplied ? (
                      <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-xl font-medium">
                        <CheckCircle size={16} />
                        <span>Müraciət edilib</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleApplyJob(job.id)}
                        className="bg-green-500 text-white px-5 py-2 rounded-xl font-medium hover:bg-green-600 transform hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md"
                      >
                        Müraciət et
                      </button>
                    )}

                    <button
                      className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                      aria-label="View details"
                    >
                      <Eye size={16} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Load More Button */}
          <div className="flex justify-center pt-6">
            <button className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors font-medium">
              Daha çox yüklə
            </button>
          </div>
        </div>

        {/* Enhanced Sidebar Filters */}
        <aside className="space-y-6 order-1 lg:order-2">
          {/* Quick Filters */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Filter size={18} />
              Sürətli Filterlər
            </h3>
            <div className="space-y-3">
              {[
                { key: "fixedPrice", label: "Sabit qiymət", count: 45 },
                { key: "hourly", label: "Saatlıq", count: 32 },
                { key: "remoteOnly", label: "Yalnız uzaqdan", count: 28 },
              ].map((filter) => (
                <label
                  key={filter.key}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedFilters[filter.key]}
                      onChange={() => handleFilterChange(filter.key)}
                      className="rounded text-green-500 focus:ring-green-500 focus:ring-2 focus:ring-offset-2"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                      {filter.label}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {filter.count}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Büdcə aralığı</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Minimum
                </label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Maksimum
                </label>
                <input
                  type="number"
                  placeholder="10000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <button className="w-full bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
                Filtirə tətbiq et
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              Son fəaliyyətlər
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="text-sm">
                  <p className="text-gray-900 font-medium">Yeni iş</p>
                  <p className="text-gray-500">React Developer</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="text-sm">
                  <p className="text-gray-900 font-medium">Müraciət cavabı</p>
                  <p className="text-gray-500">UI/UX Designer</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="text-sm">
                  <p className="text-gray-900 font-medium">Profil baxışı</p>
                  <p className="text-gray-500">2 saat əvvəl</p>
                </div>
              </div>
            </div>
          </div>

          {/* Saved Jobs Summary */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Bookmark size={18} />
              Yadda saxlanmış işlər
            </h3>
            <div className="text-center py-4">
              <div className="text-3xl font-bold text-green-500 mb-2">
                {savedJobs.size}
              </div>
              <p className="text-sm text-gray-600">Yadda saxlanmış iş</p>
              {savedJobs.size > 0 && (
                <button className="mt-3 text-green-500 hover:text-green-600 text-sm font-medium transition-colors">
                  Hamısına bax
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default JobsPage;
