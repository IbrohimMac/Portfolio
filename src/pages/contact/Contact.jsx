// import React, { useState } from "react";
// import axios from "axios";
// import "../../../sass/contact/contact.css";
// import { Link } from "react-router-dom";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const Contact = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   // const telegram_bot_id = "7260082299:AAEViDVLHGxsttsL1BkahLBqLnmLfOM9Fj0";
//   // const chat_id = "1353860090";

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;

//     // axios
//     //   .post(`https://api.telegram.org/bot${telegram_bot_id}/sendMessage`, {
//     //     chat_id: chat_id,
//     //     text: text,
//       }
//       .then((response) => {
//         toast.success("Xabar yuborildi");
//         setName("");
//         setEmail("");
//         setMessage("");
//       })
//       .catch((error) => {
//         console.error("Xatolik yuz berdi:", error);
//         toast.error("Xatolik yuz berdi");
//       });
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       handleSubmit(e);
//     }
//   };

//   return (
//     <div>
//       <div id="contact" className="home-fourth">
//         <h1>Contact With Me</h1>

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="name">Name:</label>
//             <input
//               type="text"
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//               autoComplete="off"
//             />
//           </div>
//           <div className="form-group">
//             <label htmlFor="email">Email:</label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label htmlFor="message">Message:</label>
//             <input
//               type="message"
//               id="message"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               required
//               onKeyPress={handleKeyPress}
//             />
//           </div>
//           <button type="submit" onClick={handleSubmit}>
//             Send
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Contact;
// {

// }
import React, { useState } from "react";
import axios from "axios";
import "../../../sass/contact/contact.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("/api/send-message", { name, email, message })
      .then(() => {
        toast.success("Xabar yuborildi");
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        console.error("Xatolik yuz berdi:", error);
        toast.error("Xatolik yuz berdi");
      });
  };

  return (
    <div>
      <div id="contact" className="home-fourth">
        <h1>Contact With Me</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="off"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message:</label>
            <input
              type="message"
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
          <button type="submit">Send</button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Contact;
