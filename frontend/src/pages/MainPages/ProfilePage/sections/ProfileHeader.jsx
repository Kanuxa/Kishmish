import { useState } from "react";
import {
  Camera,
  MapPin,
  Calendar,
  Edit3,
  CheckCircle,
  Share2,
  Download,
  Upload,
  CircleOff,
  User,
} from "lucide-react";
import Modal from "@/components/Modal";
import Cropper from "react-easy-crop";
import { uploadFile } from "@/firebase/firebaseService";
import { useUser } from "@/contexts/UserContext";
import { getCroppedImg } from "@/utils/cropImage";
import { useLoading } from "@/contexts/LoadingContext";
import { toast } from "react-toastify";

const ProfileHeader = ({ profileOwner, profileData }) => {
  const { updateUser } = useUser();

  const { isLoading, setIsLoading } = useLoading();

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

  const getAvailabilityStatus = (status) => {
    switch (status) {
      case "available":
        return {
          color: "bg-green-500",
          text: "Əlçatan",
          textColor: "text-green-600",
        };
      case "busy":
        return {
          color: "bg-yellow-500",
          text: "Məşğul",
          textColor: "text-yellow-600",
        };
      case "unavailable":
        return {
          color: "bg-red-500",
          text: "Əlçatan deyil",
          textColor: "text-red-600",
        };
      default:
        return {
          color: "bg-gray-500",
          text: "Bilinmir",
          textColor: "text-gray-600",
        };
    }
  };

  const availabilityStatus = getAvailabilityStatus(profileDat.availability);

  const [openModal, setOpenModal] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const profileDefaults = [
    "/images/profiles/default1.jpeg",
    "/images/profiles/default2.jpeg",
    "/images/profiles/default3.jpeg",
    "/images/profiles/default4.jpeg",
    "/images/profiles/default5.jpeg",
    "/images/profiles/default6.jpeg",
    "/images/profiles/default7.jpeg",
    "/images/profiles/default8.jpeg",
    "/images/profiles/default9.jpeg",
    "/images/profiles/default10.jpeg",
    "/images/profiles/default11.jpeg",
    "/images/profiles/default12.jpeg",
    "/images/profiles/default13.jpeg",
    "/images/profiles/default14.jpeg",
    "/images/profiles/default15.jpeg",
    "/images/profiles/default16.jpeg",
  ];

  const bannerDefaults = [
    "/images/banner/default1.jpg",
    "/images/banner/default2.jpg",
    "/images/banner/default3.jpg",
  ];

  const onImageCropComplete = (_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleCustomImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(URL.createObjectURL(file));
  };

  const handleCustomImageSave = async () => {
    setIsLoading(true);
    try {
      const croppedImage = await getCroppedImg(selectedFile, croppedAreaPixels);
      const blob = await fetch(croppedImage).then((res) => res.blob());

      const file = new File(
        [blob],
        `${openModal === "profile" ? "profile" : "banner"}-${Date.now()}.jpg`,
        { type: "image/jpeg" }
      );

      const downloadURL = await uploadFile({
        file,
        path:
          openModal === "profile"
            ? `users/${profileData.id}/profileImage`
            : `users/${profileData.id}/bannerImage`,
      });

      await updateUser({
        [openModal === "profile" ? "profileImage" : "bannerImage"]: downloadURL,
      });

      setOpenModal(null);
      setSelectedFile(null);
    } catch (e) {
      toast.error("Error setting profile image. Try again");
      console.log("Error setting profile image: ", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDefaultImageSave = async (image) => {
    setIsLoading(true);
    try {
      await updateUser({
        [openModal === "profile" ? "profileImage" : "bannerImage"]: image,
      });
      setOpenModal(null);
    } catch (e) {
      toast.error("Error setting profile image. Try again");
      console.log("Error setting profile image: ", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteImage = async () => {
    setIsLoading(true);
    try {
      await updateUser({
        [openModal === "profile" ? "profileImage" : "bannerImage"]: "",
      });
      setOpenModal(null);
    } catch (e) {
      toast.error("Error deleting profile image. Try again");
      console.log("Error deleting profile image: ", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
      {/* Cover Photo */}
      <div className="h-48 bg-gradient-to-r from-blue-600 to-blue-400 relative">
        {profileOwner && (
          <button
            className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70 transition-colors"
            onClick={() => setOpenModal("banner")}
          >
            <Camera size={20} />
          </button>
        )}
      </div>

      {/* Profile Info */}
      <div className="px-8 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between -mt-16 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-6 mb-6 lg:mb-0">
            {/* Profile Picture */}
            <div className="relative">
              <div className="w-32 h-32 bg-white rounded-2xl p-2 shadow-lg">
                <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                  {profileData?.profileImage ? (
                    <img
                      src={profileData.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-gray-400" />
                  )}
                </div>
              </div>

              {profileOwner && (
                <button
                  className="absolute -bottom-2 -right-2 p-2 bg-green-500 rounded-full text-white hover:bg-green-600 transition-colors"
                  onClick={() => setOpenModal("profile")}
                >
                  <Camera size={16} />
                </button>
              )}

              {/* Online Status */}
              <div
                className={`absolute top-2 right-2 w-6 h-6 ${availabilityStatus.color} rounded-full border-4 border-white`}
              ></div>
            </div>

            {/* Basic Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900 md:text-gray-100">
                  {profileData.name || `User${profileData.id.slice(0, 5)}`}
                </h1>
                <CheckCircle
                  size={24}
                  className="text-blue-700"
                  title="Təsdiqlənmiş profil"
                />
              </div>
              <p className="text-xl text-gray-600 mb-3">{profileDat.title}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={16} />
                  {profileDat.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  Qoşulub:{" "}
                  {new Date(profileDat.joinDate).toLocaleDateString("az")}
                </span>
                <span
                  className={`flex items-center gap-1 px-3 py-1 rounded-full ${availabilityStatus.textColor} bg-opacity-10`}
                >
                  <div
                    className={`w-2 h-2 ${availabilityStatus.color} rounded-full`}
                  ></div>
                  {availabilityStatus.text}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 text-black transition-colors">
              <Share2 size={18} />
              <span className="hidden sm:inline">Paylaş</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 text-black transition-colors">
              <Download size={18} />
              <span className="hidden sm:inline">CV</span>
            </button>
          </div>
        </div>
      </div>
      <Modal open={!!openModal} onClose={() => setOpenModal(null)}>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            {openModal === "profile"
              ? "Profil Şəkli Seçin"
              : "Banner Şəkli Seçin"}
          </h2>

          {/* Default options grid */}
          {!selectedFile && (
            <div
              className={`grid ${
                openModal === "profile" ? "grid-cols-3" : "grid-cols-2"
              } gap-3 mb-6`}
            >
              {/* No tile */}
              <div
                onClick={handleDeleteImage}
                className={`flex flex-col items-center justify-center ${
                  openModal === "profile" ? "aspect-square" : "aspect-[5/1]"
                } rounded-xl border-2 border-red-300 hover:border-red-500 hover:bg-red-50 cursor-pointer transition-colors`}
              >
                <CircleOff className="w-8 h-8 text-red-400" />
                <span className="text-sm text-red-500 mt-1 font-medium">
                  Remove Image
                </span>
              </div>

              {/* Custom upload tile */}
              <div
                onClick={() =>
                  document.getElementById("customUploadInput").click()
                }
                className={`flex flex-col items-center justify-center ${
                  openModal === "profile" ? "aspect-square" : "aspect-[5/1]"
                } rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-colors`}
              >
                <Upload className="w-8 h-8 text-gray-400" />
                <span className="text-sm text-gray-400 mt-1 font-medium">
                  Öz şəkilini Yüklə
                </span>

                <input
                  id="customUploadInput"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleCustomImageSelect}
                />
              </div>

              {/* Predefined default images */}
              {(openModal === "profile" ? profileDefaults : bannerDefaults).map(
                (image) => (
                  <img
                    key={image}
                    src={image}
                    onClick={() => handleDefaultImageSave(image)}
                    className={`${
                      openModal === "profile" ? "aspect-square" : "aspect-[5/1]"
                    } rounded-xl cursor-pointer hover:opacity-80 border border-gray-200 object-cover`}
                    alt="default"
                  />
                )
              )}
            </div>
          )}

          {/* Image cropper section (only shown after selecting file) */}
          {selectedFile && (
            <div className="relative w-full h-64 bg-gray-100 mb-6 rounded-xl overflow-hidden">
              <Cropper
                image={selectedFile}
                crop={crop}
                zoom={zoom}
                aspect={openModal === "profile" ? 1 / 1 : 5 / 1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onImageCropComplete}
              />
            </div>
          )}

          {/* Action buttons */}
          <div className="flex justify-end gap-3 mt-4">
            <button
              onClick={() => {
                setSelectedFile(null);
                setOpenModal(null);
              }}
              className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
            >
              Ləğv et
            </button>

            {selectedFile && (
              <button
                disabled={isLoading}
                onClick={handleCustomImageSave}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isLoading ? "Yüklənir..." : "Yadda saxla"}
              </button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProfileHeader;
