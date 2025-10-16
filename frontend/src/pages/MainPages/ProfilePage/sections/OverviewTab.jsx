import { Plus, X, Edit3, Check } from "lucide-react";
import { useState } from "react";
import { useUser } from "@/contexts/UserContext";
import { toast } from "react-toastify";

const OverviewTab = ({ profileOwner, profileData }) => {
  const { updateUser } = useUser();

  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bio, setBio] = useState(profileData.bio || "");

  const [isEditingSkills, setIsEditingSkills] = useState(false);
  const [skills, setSkills] = useState(profileData.skills || []);
  const [newSkill, setNewSkill] = useState("");

  const [isEditingLanguages, setIsEditingLanguages] = useState(false);
  const [languages, setLanguages] = useState(profileData.languages || []);
  const [newLanguage, setNewLanguage] = useState({ name: "", level: 3 });

  // ---- LEVEL MAPPING ----
  const levels = {
    1: { label: "Başlanğıc", value: 20, color: "bg-red-500" },
    2: { label: "Orta səviyyə", value: 40, color: "bg-yellow-500" },
    3: { label: "Yaxşı səviyyə", value: 60, color: "bg-indigo-500" },
    4: { label: "İleri səviyyə", value: 80, color: "bg-blue-500" },
    5: { label: "Ana dili", value: 100, color: "bg-green-500" },
  };

  // ---- BIO ----
  const handleBioCancel = () => {
    setBio(profileData.bio || "");
    setIsEditingBio(false);
  };

  const handleBioSave = async () => {
    if (bio.length > 500) {
      toast.error("Haqqımda məlumat uzundur.");
      return;
    }

    try {
      await updateUser({ bio });
      setIsEditingBio(false);
      toast.success("Haqqımda məlumat yeniləndi!");
    } catch (e) {
      toast.error("Xəta baş verdi. Yenidən cəhd edin.");
      console.log("Error saving bio:", e);
    }
  };

  // ---- SKILLS ----
  const handleSkillAdd = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleSkillRemove = (skillToRemove) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSkillsCancel = () => {
    setSkills(profileData.skills || []);
    setIsEditingSkills(false);
    setNewSkill("");
  };

  const handleSkillsSave = async () => {
    try {
      await updateUser({ skills });
      setIsEditingSkills(false);
      toast.success("Bacarıqlar yeniləndi!");
    } catch (e) {
      toast.error("Xəta baş verdi. Yenidən cəhd edin.");
      console.log("Error saving skills:", e);
    }
  };

  // ---- LANGUAGES ----
  const handleLanguageAdd = () => {
    if (newLanguage.name.trim()) {
      setLanguages([...languages, { ...newLanguage }]);
      setNewLanguage({ name: "", level: 3 });
    }
  };

  const handleLanguageRemove = (index) => {
    setLanguages(languages.filter((_, i) => i !== index));
  };

  const handleLanguagesCancel = () => {
    setLanguages(profileData.languages || []);
    setIsEditingLanguages(false);
    setNewLanguage({ name: "", level: 3 });
  };

  const handleLanguagesSave = async () => {
    try {
      await updateUser({ languages });
      setIsEditingLanguages(false);
      toast.success("Dillər yeniləndi!");
    } catch (e) {
      toast.error("Xəta baş verdi. Yenidən cəhd edin.");
      console.log("Error saving laanguages:", e);
    }
  };

  return (
    <>
      {/* About Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">Haqqımda</h3>
          {profileOwner && !isEditingBio && (
            <button
              onClick={() => setIsEditingBio(true)}
              className="flex items-center gap-1 text-blue-500 hover:text-blue-600 text-sm"
            >
              <Edit3 size={16} />
              Redaktə et
            </button>
          )}
        </div>

        {isEditingBio ? (
          <div className="flex flex-col gap-3">
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
              placeholder="Haqqınızda məlumat yazın..."
            />
            <div className="flex justify-end">
              <span
                className={`text-sm ${
                  bio.length > 500 ? "text-red-500" : "text-gray-500"
                }`}
              >
                {bio.length}/500
              </span>
            </div>
            <div className="flex gap-2 justify-end">
              <button
                onClick={handleBioSave}
                className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"
              >
                <Check size={14} />
                Yadda saxla
              </button>
              <button
                onClick={handleBioCancel}
                className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm"
              >
                <X size={14} />
                Ləğv et
              </button>
            </div>
          </div>
        ) : profileData.bio ? (
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {profileData.bio}
          </p>
        ) : (
          <p className="text-gray-400 italic">
            {profileOwner
              ? "Haqqımda məlumat əlavə edin."
              : "İstifadəçi haqqında məlumat yoxdur."}
          </p>
        )}
      </div>

      {/* Skills Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">Bacarıqlar</h3>
          {profileOwner && !isEditingSkills && (
            <button
              onClick={() => setIsEditingSkills(true)}
              className="flex items-center gap-1 text-blue-500 hover:text-blue-600 text-sm"
            >
              <Edit3 size={16} />
              Redaktə et
            </button>
          )}
        </div>

        {isEditingSkills ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium flex items-center"
                >
                  {skill}
                  <button
                    onClick={() => handleSkillRemove(skill)}
                    className="ml-2 text-gray-400 hover:text-red-500"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Yeni bacarıq əlavə et"
                className="flex-1 border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
              <button
                onClick={handleSkillAdd}
                className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"
              >
                <Plus size={14} />
                Əlavə et
              </button>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                onClick={handleSkillsSave}
                className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"
              >
                <Check size={14} />
                Yadda saxla
              </button>
              <button
                onClick={handleSkillsCancel}
                className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm"
              >
                <X size={14} />
                Ləğv et
              </button>
            </div>
          </div>
        ) : skills?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-green-500 hover:text-white transition-colors cursor-pointer"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic">
            {profileOwner
              ? "Bacarıqlar əlavə edin."
              : "Bu istifadəçi hələ bacarıq əlavə etməyib."}
          </p>
        )}
      </div>

      {/* Languages Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">Dillər</h3>
          {profileOwner && !isEditingLanguages && (
            <button
              onClick={() => setIsEditingLanguages(true)}
              className="flex items-center gap-1 text-blue-500 hover:text-blue-600 text-sm"
            >
              <Edit3 size={16} />
              Redaktə et
            </button>
          )}
        </div>

        {isEditingLanguages ? (
          <div className="flex flex-col gap-4">
            {languages.map((language, index) => {
              const levelData = levels[language.level] || levels[3];
              return (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-900 font-medium">
                        {language.name}
                      </span>
                      <button
                        onClick={() => handleLanguageRemove(index)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <span className="text-sm text-gray-600">
                      {levels[language.level]?.label}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`${levelData.color} h-2.5 rounded-full`}
                      style={{ width: `${levelData.value}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}

            {/* Add new language */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newLanguage.name}
                onChange={(e) =>
                  setNewLanguage({ ...newLanguage, name: e.target.value })
                }
                placeholder="Dil adı (məs: İngilis dili)"
                className="flex-1 border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
              <select
                value={newLanguage.level}
                onChange={(e) =>
                  setNewLanguage({
                    ...newLanguage,
                    level: Number(e.target.value),
                  })
                }
                className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                {Object.entries(levels).map(([key, val]) => (
                  <option key={key} value={key}>
                    {val.label}
                  </option>
                ))}
              </select>
              <button
                onClick={handleLanguageAdd}
                className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"
              >
                <Plus size={14} />
                Əlavə et
              </button>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                onClick={handleLanguagesSave}
                className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"
              >
                <Check size={14} />
                Yadda saxla
              </button>
              <button
                onClick={handleLanguagesCancel}
                className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm"
              >
                <X size={14} />
                Ləğv et
              </button>
            </div>
          </div>
        ) : languages?.length > 0 ? (
          <div className="space-y-4">
            {languages.map((language, index) => {
              const levelData = levels[language.level] || levels[3];
              return (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900 font-medium">
                      {language.name}
                    </span>
                    <span className="text-sm text-gray-600">
                      {levels[language.level]?.label}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`${levelData.color} h-2.5 rounded-full`}
                      style={{ width: `${levelData.value}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-400 italic">
            {profileOwner
              ? "Dillər əlavə edin."
              : "Bu istifadəçi hələ dil məlumatı əlavə etməyib."}
          </p>
        )}
      </div>
    </>
  );
};

export default OverviewTab;
