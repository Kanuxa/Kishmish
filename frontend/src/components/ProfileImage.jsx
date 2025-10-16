import { User } from "lucide-react";
import { useState } from "react";

function ProfileImage({ src }) {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {imgError || !src ? (
        <div className="w-14 aspect-square rounded-full flex items-center justify-center bg-gray-200 p-1 border-1 border-gray-300">
          <User className="w-14 aspect-square text-gray-500" />
        </div>
      ) : (
        <img
          src={src}
          alt="Profile"
          className="w-14 aspect-square rounded-full object-cover border-1 border-gray-300"
          onError={() => setImgError(true)}
        />
      )}
    </>
  );
}

export default ProfileImage;
