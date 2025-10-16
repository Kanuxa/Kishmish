import { Star, User } from "lucide-react";
import { useState } from "react";

const ReviewsTab = () => {
  // const ReviewsTab = ({ profileOwner, profileData }) => {
  const [reviews] = useState([
    {
      id: 1,
      client: "Əli Həsənov",
      rating: 5,
      comment: "Əla işçi! Layihə vaxtında və keyfiyyətlə tamamlandı.",
      project: "E-commerce Platform",
      date: "2024-01-15",
    },
    {
      id: 2,
      client: "Leyla Məmmədova",
      rating: 5,
      comment: "Çox peşəkar yanaşma. Tövsiyə edirəm!",
      project: "Task Management App",
      date: "2023-12-10",
    },
  ]);

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
              <User size={20} className="text-gray-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{review.client}</h4>
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-2">{review.comment}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>Layihə: {review.project}</span>
                <span>•</span>
                <span>{new Date(review.date).toLocaleDateString("az")}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewsTab;
