    import { Mail, Phone, MapPin } from "lucide-react";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Music,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <h2 className="text-3xl text-black text-font-semibold mb-4">Cureva</h2>
          <p className="text-gray-700 leading-relaxed">
            Stay up to date on the latest features and releases by joining our socials
          </p>

          <div className="flex items-center gap-4 mt-6">
            {[Facebook, Instagram, Twitter, Youtube, Music].map((Icon, i) => (
              <div
                key={i}
                className="p-3 bg-teal-700 text-white rounded-full shadow hover:bg-teal-800 cursor-pointer transition"
              >
                <Icon size={18} />
              </div>
            ))}
          </div>
        </div>

        {/* Pages */}
        <div>
          <h3 className="text-xl text-black font-semibold mb-4">Pages</h3>

          <ul className="space-y-2 text-gray-700">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">About</li>
            <li className="hover:text-black cursor-pointer">Contact</li>
            <li className="hover:text-black cursor-pointer">FAQs</li>
            <li className="hover:text-black cursor-pointer">Error 404</li>
          </ul>
        </div>

        {/* CMS Pages */}
        <div>
          <h3 className="text-xl text-black font-semibold mb-4">CMS Pages</h3>

          <ul className="space-y-2 text-gray-700">
            <li className="hover:text-black cursor-pointer">Services</li>
            <li className="hover:text-black cursor-pointer">Careers</li>
            <li className="hover:text-black cursor-pointer">Doctors</li>
            <li className="hover:text-black cursor-pointer">Blog</li>
          </ul>
        </div>

        {/* Address Section */}
        <div>
          <h3 className="text-xl text-black font-semibold mb-4">Address</h3>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <div className="p-3 bg-teal-700 text-white rounded-full shadow">
                <Mail size={18} />
              </div>
              <p className="text-gray-700">testing@gmail.com</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-teal-700 text-white rounded-full shadow">
                <Phone size={18} />
              </div>
              <p className="text-gray-700">+1 234 567 890</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-teal-700 text-white rounded-full shadow">
                <MapPin size={18} />
              </div>
              <p className="text-gray-700">Asterdam, NL</p>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}
