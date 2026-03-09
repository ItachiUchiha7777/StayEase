import { useState } from "react";
import { motion } from "motion/react";
import { Camera } from "lucide-react";
import { AMENITIES_OPTIONS } from "../constants";
import { React } from "react";
interface ListPageProps {
  onComplete: () => void;
}

export default function ListPage({ onComplete }: ListPageProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    rent: "",
    advance: "",
    security: "",
    location: "",
    type: "Boys",
    amenities: [] as string[],
    images: [] as File[],
  });

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const data = new FormData();

    // Append regular fields
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("location", formData.location);
    data.append("type", formData.type);
    data.append("rent", String(Number(formData.rent)));
    data.append("advance", String(Number(formData.advance)));
    data.append("security", String(Number(formData.security)));

    // Append amenities as JSON string (parse on backend)
    data.append("amenities", JSON.stringify(formData.amenities));

    
    formData.images.forEach((file) => data.append("images", file));
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/pgs", {
      method: "POST",
      credentials: "include",
       headers: {
    Authorization: `Bearer ${token}`, // ✅ add this
  },
      body: data,
    });

    if (res.ok) onComplete();
    else {
      const err = await res.json();
      alert(err.error || "Failed to list PG");
    }
  } catch {
    alert("Failed to list PG");
  }
};

  const toggleAmenity = (name: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(name)
        ? prev.amenities.filter((a) => a !== name)
        : [...prev.amenities, name],
    }));
  };

  return (
    <motion.div
      key="list"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-3xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-12 pb-20">
        <div className="space-y-2">
          <h1 className="text-4xl font-serif font-light">List your PG</h1>
          <p className="text-zinc-500">
            Share the details of your accommodation with potential residents.
          </p>
        </div>

        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Property Title
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Modern Luxury PG for Boys"
                className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Location
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Indiranagar, Bangalore"
                className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Description
            </label>
            <textarea
              required
              rows={4}
              placeholder="Describe the PG, rules, and nearby attractions..."
              className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Monthly Rent (₹)", key: "rent", placeholder: "8000" },
              {
                label: "Security Deposit (₹)",
                key: "security",
                placeholder: "15000",
              },
              { label: "Advance (₹)", key: "advance", placeholder: "5000" },
            ].map((field) => (
              <div key={field.key} className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                  {field.label}
                </label>
                <input
                  required
                  type="number"
                  placeholder={field.placeholder}
                  className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
                  value={formData[field.key as keyof typeof formData] as string}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.key]: e.target.value })
                  }
                />
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              PG Type
            </label>
            <div className="flex gap-4">
              {["Boys", "Girls", "Unisex"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: t })}
                  className={`flex-1 py-4 rounded-2xl border transition-all ${
                    formData.type === t
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Amenities
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {AMENITIES_OPTIONS.map((opt) => (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => toggleAmenity(opt.name)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                    formData.amenities.includes(opt.name)
                      ? "border-zinc-900 bg-zinc-50"
                      : "border-zinc-100 bg-white text-zinc-400"
                  }`}
                >
                  <opt.icon size={20} />
                  <span className="text-sm font-medium">{opt.name}</span>
                </button>
              ))}
            </div>
          </div>




              <input
  type="file"
  accept="image/*"
  multiple
  className="hidden"
  id="photo-upload"
  onChange={(e) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({ ...prev, images: [...prev.images, ...files] }));
  }}
/>
<label htmlFor="photo-upload" className="...your existing upload UI...">
  {/* your camera icon div */}
</label>





          <div className="space-y-4">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Photos
            </label>
            <div className="border-2 border-dashed border-zinc-200 rounded-3xl p-12 text-center space-y-4 hover:border-zinc-300 transition-colors cursor-pointer">
              <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto text-zinc-400">
                <Camera size={32} />
              </div>
              <div className="space-y-1">
                <p className="font-medium">Click to upload photos</p>
                <p className="text-sm text-zinc-400">
                  Support JPG, PNG up to 10MB
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-8 border-t border-zinc-100">
          <button type="submit" className="flex-1 btn-primary">
            List Property
          </button>
          <button type="button" onClick={onComplete} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </motion.div>
  );
}
