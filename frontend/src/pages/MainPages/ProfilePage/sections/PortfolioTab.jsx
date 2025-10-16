import {
  Camera,
  ExternalLink,
  Edit3,
  Plus,
  X,
  Check,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useUser } from "@/contexts/UserContext";
import { toast } from "react-toastify";

const PortfolioTab = ({ profileOwner, profileData }) => {
  const { updateUser } = useUser();

  const [isEditing, setIsEditing] = useState(false);

  // Internal (read-only) & external (editable) projects
  const [internalPortfolio] = useState(profileData.portfolio?.internal || []);
  const [externalPortfolio, setExternalPortfolio] = useState(
    profileData.portfolio?.external || []
  );

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    image: "",
    tags: "",
    link: "",
    status: "Davam edir",
  });

  // ---- HANDLERS ----
  const handleAddProject = () => {
    if (!newProject.title.trim()) {
      toast.error("Layihə adı tələb olunur.");
      return;
    }

    const project = {
      ...newProject,
      id: Date.now(),
      tags: newProject.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    setExternalPortfolio([...externalPortfolio, project]);
    setNewProject({
      title: "",
      description: "",
      image: "",
      tags: "",
      link: "",
      status: "Davam edir",
    });
  };

  const handleRemoveProject = (id) => {
    setExternalPortfolio(externalPortfolio.filter((p) => p.id !== id));
  };

  const handleCancel = () => {
    setExternalPortfolio(profileData.portfolio?.external || []);
    setIsEditing(false);
    setNewProject({
      title: "",
      description: "",
      image: "",
      tags: "",
      link: "",
      status: "Davam edir",
    });
  };

  const handleSave = async () => {
    try {
      await updateUser({
        portfolio: {
          internal: internalPortfolio,
          external: externalPortfolio,
        },
      });
      setIsEditing(false);
      toast.success("Portfolio yeniləndi!");
    } catch (error) {
      console.error("Error saving portfolio:", error);
      toast.error("Portfolio saxlanarkən xəta baş verdi.");
    }
  };

  return (
    <div className="space-y-8">
      {/* INTERNAL PROJECTS */}
      {internalPortfolio.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Saytdakı layihələr
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internalPortfolio.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera size={48} className="text-gray-400" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {project.title}
                    </h4>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        project.status === "Tamamlandı"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    className="flex items-center gap-2 text-green-500 hover:text-green-600 text-sm font-medium"
                    onClick={() => window.open(project.link, "_blank")}
                  >
                    <ExternalLink size={16} />
                    Layihəyə bax
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EXTERNAL PROJECTS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">
            Şəxsi layihələr
          </h3>
          {profileOwner && !isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 text-blue-500 hover:text-blue-600 text-sm"
            >
              <Edit3 size={16} />
              Redaktə et
            </button>
          )}
        </div>

        {isEditing ? (
          <div className="flex flex-col gap-6">
            {/* Existing Projects */}
            {externalPortfolio.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl border border-gray-200 p-4 relative"
              >
                <button
                  onClick={() => handleRemoveProject(project.id)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) =>
                        setExternalPortfolio((prev) =>
                          prev.map((p) =>
                            p.id === project.id
                              ? { ...p, title: e.target.value }
                              : p
                          )
                        )
                      }
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm mb-2"
                      placeholder="Layihə başlığı"
                    />
                    <textarea
                      value={project.description}
                      onChange={(e) =>
                        setExternalPortfolio((prev) =>
                          prev.map((p) =>
                            p.id === project.id
                              ? { ...p, description: e.target.value }
                              : p
                          )
                        )
                      }
                      rows={2}
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm resize-none mb-2"
                      placeholder="Layihə təsviri"
                    />
                    <input
                      type="text"
                      value={project.tags.join(", ")}
                      onChange={(e) =>
                        setExternalPortfolio((prev) =>
                          prev.map((p) =>
                            p.id === project.id
                              ? {
                                  ...p,
                                  tags: e.target.value
                                    .split(",")
                                    .map((t) => t.trim()),
                                }
                              : p
                          )
                        )
                      }
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm mb-2"
                      placeholder="Etiketlər (vergüllə ayırın)"
                    />
                    <input
                      type="text"
                      value={project.link || ""}
                      onChange={(e) =>
                        setExternalPortfolio((prev) =>
                          prev.map((p) =>
                            p.id === project.id
                              ? { ...p, link: e.target.value }
                              : p
                          )
                        )
                      }
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                      placeholder="Layihə linki"
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Add New Project */}
            <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-4">
              <h4 className="font-medium text-gray-700 mb-3">
                Yeni layihə əlavə et
              </h4>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) =>
                    setNewProject({ ...newProject, title: e.target.value })
                  }
                  placeholder="Layihə başlığı"
                  className="flex-1 border border-gray-300 rounded-lg p-2 text-sm"
                />
                <button
                  onClick={handleAddProject}
                  className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"
                >
                  <Plus size={14} />
                  Əlavə et
                </button>
              </div>
            </div>

            {/* Save / Cancel */}
            <div className="flex gap-2 justify-end">
              <button
                onClick={handleSave}
                className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm"
              >
                <Check size={14} />
                Yadda saxla
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm"
              >
                <X size={14} />
                Ləğv et
              </button>
            </div>
          </div>
        ) : externalPortfolio.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {externalPortfolio.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera size={48} className="text-gray-400" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {project.title}
                    </h4>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        project.status === "Tamamlandı"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.link && (
                    <button
                      onClick={() => window.open(project.link, "_blank")}
                      className="flex items-center gap-2 text-green-500 hover:text-green-600 text-sm font-medium"
                    >
                      <ExternalLink size={16} />
                      Layihəyə bax
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic">
            {profileOwner
              ? "Şəxsi layihələr əlavə edin."
              : "Bu istifadəçi hələ şəxsi layihə əlavə etməyib."}
          </p>
        )}
      </div>
    </div>
  );
};

export default PortfolioTab;