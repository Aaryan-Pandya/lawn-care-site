"use client";

export default function MapPlaceholder() {
  return (
    <div className="w-full h-64 md:h-80 rounded-2xl bg-gray-200 flex items-center justify-center overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d209277.73911762608!2d-89.69653868889113!3d35.05043033277729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887f8a0b1c3c9f0f%3A0x8c6c1e0b5c9e0b0!2sCollierville%2C%20TN!5e0!3m2!1sen!2sus!4v1"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Collierville, TN area map"
        className="grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
      />
    </div>
  );
}
