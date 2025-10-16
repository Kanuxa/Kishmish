import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Globe,
  Star,
  Award,
  Briefcase,
  X,
  MessageCircle,
} from "lucide-react";
import ProfileHeader from "./sections/ProfileHeader";
import OverviewTab from "./sections/OverviewTab";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import { useUser } from "../../../contexts/UserContext";
import { useLoading } from "../../../contexts/LoadingContext";
import { getDocument } from "../../../firebase/firebaseService";
import PortfolioTab from "./sections/PortfolioTab";
import ExperienceTab from "./sections/ExperienceTab";
import ReviewsTab from "./sections/ReviewsTab";

const ProfilePage = ({ selectedUser }) => {
  const { userData } = useUser();
  const { setIsLoading } = useLoading();
  const navigate = useNavigate();

  const { userId } = useParams();
  const profileOwner = userData.id == userId;

  const [profileData, setProfileData] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || "overview"
  );

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab: tab });
  };

  useEffect(() => {
    const fetchProfileData = async () => {
      setIsLoading(true);
      try {
        const fetchedProfileData = await getDocument({
          collection: "users",
          docId: userId,
        });
        fetchedProfileData
          ? setProfileData(fetchedProfileData)
          : setProfileData("notFound");
      } catch (error) {
        console.error("Error fetching profile data: " + error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (profileOwner) setProfileData(userData);
    if (selectedUser) setProfileData(selectedUser);
    else fetchProfileData();
  }, [profileOwner, userData, selectedUser, userId, setIsLoading]);

  const [profileDat] = useState({
    name: "Vasif Mustafayev",
    title: "Senior Full Stack Developer",
    location: "Bakı, Azərbaycan",
    email: "vasif@example.com",
    phone: "+994 50 123 45 67",
    website: "vasifmustafayev.com",
    joinDate: "2022-03-15",
    bio: "Təcrübəli full-stack developer. 5+ il təcrübə ilə React, Node.js və Python texnologiyalarında ixtisaslaşıram. Keyfiyyətli və müasir həllərin yaradılmasında məharətliyəm.",
    hourlyRate: 45,
    availability: "available",
    skills: [
      "React",
      "JavaScript",
      "Python",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Docker",
    ],
    languages: [
      { name: "Azərbaycan dili", level: "Ana dili" },
      { name: "İngilis dili", level: "İleri səviyyə" },
      { name: "Türk dili", level: "Orta səviyyə" },
    ],
  });

  const [stats] = useState({
    totalProjects: 47,
    completedProjects: 44,
    successRate: 98,
    totalEarnings: 28500,
    rating: 4.9,
    reviews: 32,
    responseTime: "1 saat",
    profileViews: 156,
  });

  const tabs = [
    { id: "overview", label: "Ümumi", icon: User },
    { id: "portfolio", label: "Portfolio", icon: Briefcase },
    { id: "experience", label: "Təcrübə", icon: Award },
    { id: "reviews", label: "Rəylər", icon: Star },
  ];

  if (!profileData) return null;

  if (profileData === "notFound")
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center bg-gray-50 px-4">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-100 text-red-500 mb-6">
          <X size={40} strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Profil tapılmadı
        </h2>
        <p className="text-gray-500 max-w-sm">
          Üzr istəyirik, bu istifadəçi profili mövcud deyil və ya silinib.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="mt-6 px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors"
        >
          Geri qayıt
        </button>
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <ProfileHeader
        profileOwner={profileOwner}
        profileData={profileOwner ? userData : profileData}
      />

      {/* Stats Cards */}
      {/* <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Briefcase size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalProjects}
              </p>
              <p className="text-sm text-gray-500">Layihə</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Star size={20} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.rating}</p>
              <p className="text-sm text-gray-500">Reytinq</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {stats.successRate}%
              </p>
              <p className="text-sm text-gray-500">Uğur</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <DollarSign size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                ${stats.totalEarnings}
              </p>
              <p className="text-sm text-gray-500">Qazanc</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <Clock size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {stats.responseTime}
              </p>
              <p className="text-sm text-gray-500">Cavab müddəti</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Eye size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {stats.profileViews}
              </p>
              <p className="text-sm text-gray-500">Baxış</p>
            </div>
          </div>
        </div>
      </div> */}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Navigation Tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => changeTab(tab.id)}
                    className={`w-full md:w-fit flex justify-center md:justify-start items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap overflow-x-hidden ${
                      activeTab === tab.id
                        ? "text-green-500 border-b-2 border-green-500"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="hidden md:block">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === "overview" && (
              <OverviewTab
                profileOwner={profileOwner}
                profileData={profileOwner ? userData : profileData}
              />
            )}

            {activeTab === "portfolio" && (
              <PortfolioTab
                profileOwner={profileOwner}
                profileData={profileOwner ? userData : profileData}
              />
            )}

            {activeTab === "experience" && (
              <ExperienceTab
                profileOwner={profileOwner}
                profileData={profileOwner ? userData : profileData}
              />
            )}

            {activeTab === "reviews" && (
              <ReviewsTab
                profileOwner={profileOwner}
                profileData={profileOwner ? userData : profileData}
              />
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Əlaqə Məlumatları
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-gray-500" />
                <span className="text-gray-600 truncate">
                  {profileDat.email}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-gray-500" />
                <span className="text-gray-600 truncate">
                  {profileDat.phone}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-gray-500" />
                <span className="text-green-500 truncate">
                  {profileDat.website}
                </span>
              </div>
            </div>
            <button className="w-full mt-4 bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
              <MessageCircle size={18} />
              Mesaj göndər
            </button>
          </div>

          {/* Rate Info */}
          {/* <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Qiymət Məlumatları
            </h3>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-2">
                ${profileDat.hourlyRate}
              </div>
              <p className="text-gray-600">saatlıq</p>
              <button className="w-full mt-4 border border-green-500 text-green-500 py-3 rounded-xl hover:bg-green-500 hover:text-white transition-colors">
                İş təklif et
              </button>
            </div>
          </div> */}

          {/* Quick Stats */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Tez Statistika
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Layihələr</span>
                <span className="font-semibold text-gray-900">
                  {stats.totalProjects}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Tamamlanan</span>
                <span className="font-semibold text-gray-900">
                  {stats.completedProjects}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Uğur dərəcəsi</span>
                <span className="font-semibold text-gray-900">
                  {stats.successRate}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Rəylər</span>
                <span className="font-semibold text-gray-900">
                  {stats.reviews}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProfilePage;
