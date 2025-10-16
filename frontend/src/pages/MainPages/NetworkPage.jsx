import { Heart, MessageCircle, Share2, User } from "lucide-react";
import { posts } from "../../constants/posts";

const NetworkPage = () => (
  <div className="p-6">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 pb-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="text-gray-500" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{post.author}</h4>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{post.content}</p>

              {post.image && (
                <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Image</span>
                </div>
              )}
            </div>

            <div className="border-t px-6 py-3">
              <div className="flex items-center justify-between">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition">
                  <Heart size={18} />
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition">
                  <MessageCircle size={18} />
                  <span>{post.comments}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition">
                  <Share2 size={18} />
                  <span>{post.shares}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Atakhan Ahmedli</h3>
            <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-600 transition">
              New Post
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-4">Kishmish co-founder</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Network</h3>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="text-gray-500" size={20} />
                </div>
                <button className="bg-blue-800 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default NetworkPage;
