import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaImages,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

export default function ProjectGallery({
  screenshots,
  showGallery,
  setShowGallery,
}) {
  const previewImages = screenshots.slice(0, 6);

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (selectedImage === null) return;

      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") previousImage();
    };

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, [selectedImage]);

  const nextImage = () => {
    if (selectedImage === null) return;

    setSelectedImage((selectedImage + 1) % screenshots.length);
  };

  const previousImage = () => {
    if (selectedImage === null) return;

    setSelectedImage(
      (selectedImage - 1 + screenshots.length) %
        screenshots.length
    );
  };

  return (
    <>
      {/* Preview */}

      <section className="mt-24">

        <div className="mb-12 text-center">

          <h2 className="text-4xl font-black">

            <span className="text-white">
              Project
            </span>{" "}

            <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
              Gallery
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-gray-400">
            Deployment screenshots captured while building the AWS Auto Scaling
            Infrastructure project.
          </p>

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {previewImages.map((img, index) => (

            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              onClick={() => setSelectedImage(index)}
              className="cursor-pointer overflow-hidden rounded-3xl border border-gray-700 bg-[#111827] shadow-xl"
            >

              <img
                src={img}
                alt={`Screenshot ${index + 1}`}
                className="h-72 w-full object-cover transition duration-500 hover:scale-110"
              />

            </motion.div>

          ))}

        </div>

        {screenshots.length > 6 && (

          <div className="mt-12 text-center">

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowGallery(true)}
              className="inline-flex items-center gap-3 rounded-xl bg-[#38BDF8] px-8 py-4 font-semibold text-black"
            >

              <FaImages size={20} />

              View All {screenshots.length} Screenshots

            </motion.button>

          </div>

        )}

      </section>

      {/* Gallery */}

      <AnimatePresence>

        {showGallery && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/90 p-6 backdrop-blur-md"
          >

            <div className="mx-auto h-full max-w-7xl overflow-hidden rounded-3xl border border-gray-700 bg-[#111827] p-8">

              <div className="mb-8 flex items-center justify-between">

                <div>

                  <h3 className="text-3xl font-bold text-[#38BDF8]">
                    AWS Project Gallery
                  </h3>

                  <p className="mt-2 text-gray-400">
                    {screenshots.length} Deployment Screenshots
                  </p>

                </div>

                <button
                  onClick={() => setShowGallery(false)}
                  className="rounded-xl bg-red-500/20 p-3 text-red-400 transition hover:bg-red-500 hover:text-white"
                >
                  <FaTimes size={22} />
                </button>

              </div>

              <div className="grid max-h-[75vh] gap-6 overflow-y-auto pr-2 md:grid-cols-2 lg:grid-cols-3">

                {screenshots.map((img, index) => (

                  <motion.img
                    key={index}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.25 }}
                    src={img}
                    alt={`Screenshot ${index + 1}`}
                    onClick={() => setSelectedImage(index)}
                    className="cursor-pointer rounded-2xl border border-gray-700 shadow-xl"
                  />

                ))}

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

      {/* Full Screen Viewer */}

      <AnimatePresence>

        {selectedImage !== null && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 p-6"
          >

            <button
              onClick={(e) => {
                e.stopPropagation();
                previousImage();
              }}
              className="absolute left-6 rounded-full bg-white/10 p-4 text-white transition hover:bg-white/20"
            >
              <FaChevronLeft size={24} />
            </button>

            <img
              src={screenshots[selectedImage]}
              alt="Project Screenshot"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[90vw] rounded-2xl"
            />

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-6 rounded-full bg-white/10 p-4 text-white transition hover:bg-white/20"
            >
              <FaChevronRight size={24} />
            </button>

            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-6 top-6 rounded-full bg-red-500 p-3 text-white transition hover:bg-red-600"
            >
              <FaTimes size={20} />
            </button>

            <div className="absolute bottom-6 rounded-full bg-black/60 px-5 py-2 text-white">
              {selectedImage + 1} / {screenshots.length}
            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}