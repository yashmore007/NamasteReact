const ContactUs = () => {
  return (
    <div className="w-full h-[80vh] flex justify-center">
      <div className="flex flex-col mt-12 items-center">
        <h1 className="font-bold text-2xl">Contact Us</h1>
        <form className="flex flex-col">
          <input
            type="text"
            placeholder="Enter your full name"
            className="border border-black mt-2 p-2 rounded-lg"
          />

          <input
            type="email"
            placeholder="Enter your email"
            className="border border-black mt-2 p-2 rounded-lg"
          />

          <textarea
            placeholder="Enter your message"
            className="border border-black mt-2 p-2 rounded-lg"
          ></textarea>

          <button
            type="submit"
            className="border border-black mx-auto mt-2 p-1 rounded-lg"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
