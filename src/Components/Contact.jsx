import { Section } from "lucide-react";
import React from "react";
import Swal from "sweetalert2";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "582e39fb-2067-4166-b210-b647ea4f562e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      Swal.fire({
        title: "Success",
        text: "Form Submit Successfully",
        icon: "success",
      });
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <>
      <div className="Contact ">
        <form className="" onSubmit={onSubmit}>
          <h1 className="text-4xl mb-5 font-bold text-center ">Contact Us</h1>
          <div className="box">
            <label>Full Name</label>
            <input
              className=""
              type="text"
              placeholder="Enter your name"
              name="name"
              required
            />
          </div>
          <div className="box">
            <label>Email Address</label>
            <input
              className=""
              type="email"
              placeholder="Enter your email"
              name="email"
              required
            />
          </div>
          <div className="box">
            <label>Your Message</label>
            <textarea
              name="message"
              className="message"
              placeholder="Enter your message"
              required
            ></textarea>
          </div>

          <button>Submit</button>
        </form>
      </div>
    </>
  );
};

export default Contact;
