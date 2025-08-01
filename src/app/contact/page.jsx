"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  sendMessageSuccess,
  sendMessageError,
  resetStatus,
} from "@/features/contact/contactSlice";

const ContactPage = () => {
  const dispatch = useDispatch();
  const { success, error } = useSelector((state) => state.contact);
  const form = useRef();
  const text = "Say Hello";

  const [formError, setFormError] = useState({ message: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(resetStatus());
    setFormError({ message: "", email: "" });

    const message = form.current.message.value.trim();
    const email = form.current.email.value.trim();

    let hasError = false;
    const newErrors = { message: "", email: "" };

    if (message.length <= 5) {
      newErrors.message = "Message must be more than 5 characters.";
      hasError = true;
    }

    if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email address.";
      hasError = true;
    }

    if (hasError) {
      setFormError(newErrors);
      dispatch(sendMessageError());
    } else {
      dispatch(sendMessageSuccess());
      form.current.reset();
    }
  };

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
        {/* Text Container */}
        <div className="h-1/2 lg:h-full lg:w-1/2 flex items-center justify-center text-6xl">
          <motion.div>
            {text.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.1,
                }}
              >
                {letter}
              </motion.span>
            ))}
            😊
          </motion.div>
        </div>

        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          ref={form}
          className="h-1/2 lg:h-full lg:w-1/2 bg-red-50 rounded-xl text-xl flex flex-col gap-6 justify-center p-24"
        >
          <span>Dear Lama Dev,</span>
          <textarea
            name="message"
            rows={6}
            className="bg-transparent border-b-2 border-b-black outline-none resize-none"
            placeholder="Write your message..."
          />
          {formError.message && (
            <span className="text-red-500 text-sm">{formError.message}</span>
          )}

          <span>My mail address is:</span>
          <input
            name="email"
            type="text"
            className="bg-transparent border-b-2 border-b-black outline-none"
            placeholder="your@email.com"
          />
          {formError.email && (
            <span className="text-red-500 text-sm">{formError.email}</span>
          )}

          <span>Regards</span>
          <button className="bg-purple-200 rounded font-semibold text-gray-600 p-4">
            Send
          </button>

          {success && (
            <span className="text-green-600 font-semibold">
              Your message has been sent successfully!
            </span>
          )}
          {error && !formError.message && !formError.email && (
            <span className="text-red-600 font-semibold">
              Something went wrong!
            </span>
          )}
        </form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
