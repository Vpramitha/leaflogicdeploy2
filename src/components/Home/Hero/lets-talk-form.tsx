import { useState } from "react";
import toast from "react-hot-toast";
import Logo from "@/components/Layout/Header/Logo";

const LetsTalkForm = () => {

  const [loading, setLoading] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Email Validation
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (formData.message.trim().length < 5) {
      toast.error("Message should be at least 5 characters");
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success("Message sent successfully!");

      // Clear form
      setFormData({
        email: "",
        message: "",
      });

      // Show thank you screen
      setShowThankYou(true);

    } catch (error) {
      toast.error("Something went wrong!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">

      <div className="flex justify-center mb-10">
        <Logo />
      </div>

      {/* THANK YOU VIEW */}
      {showThankYou ? (

        <div className="text-center bg-dark_grey border border-dark_border rounded-xl p-10">
          <h2 className="text-white text-24 font-semibold mb-3">
            Thank You! 🎉
          </h2>
          <p className="text-muted text-opacity-70">
            Your message has been sent successfully.
            <br />
            We will contact you soon.
          </p>
        </div>

      ) : (

        /* FORM VIEW */
        <form onSubmit={handleSubmit}>

          <h2 className="text-white text-22 font-medium mb-6 text-center">
            Let's Talk
          </h2>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-4 py-3 w-full focus:border-primary focus-visible:outline-0"
            />
          </div>

          {/* Message */}
          <div className="mb-5">
            <textarea
              name="message"
              placeholder="Type your message..."
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
              className="text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-4 py-3 w-full focus:border-primary focus-visible:outline-0 resize-none"
            />
          </div>

          {/* Send Button */}
          <button
            disabled={loading}
            className="hover:text-darkmode font-medium text-18 bg-transparent w-full border border-primary rounded-lg py-3 text-primary hover:bg-primary transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      )}

    </div>
  );
};

export default LetsTalkForm;
