import WebChatAppImg from "../assets/WebChatApplication.png"
import LinearClockImg from "../assets/LinearClock.png";
import PCBuilderImg from "../assets/CodeBrewPCBuilder.png";
import CodeBrewCoffeeImg from "../assets/CodeBrewCoffee.png";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <section id="projects-section">
      <h2>My Projects</h2>
      <div className="content-box">
        <h3>Web Chat Application</h3>
        <p className="project-description">
          Group-based application completed at Keyin College. This application was built using
          Express.js, MongoDB, and WebSocket technology. The system implements authentification
          and authorization, enabling users to register and log in to participate in a real-time
          chat environment. The participants receive notifications when users joins or leave the
          room. Each message sent is stored securely in a MongoDB database. Administrative users
          have access to a special dashboard which grants them enhanced privileges, including the
          ability to ban and unban accounts.
          <br />
          <a
            href="https://github.com/GallantJoseph/Final_Sprint-S3_FullStack_Databases"
            target="_blank"
          >
            GitHub Project
          </a>
        </p>
        <img src={WebChatAppImg} alt="Screenshot of Web Chat Application Website" />
      </div>
      <div className="content-box">
        <h3>Linear Clock</h3>
        <p className="project-description">
          A fun personal project. This clock shows the time on a linear scale
          and allows you to define an activity period. It's a great tool for
          those who struggle with time blindness, such as, but not limited to,
          people with ADHD. You can try it yourself now! It was developed using React.
          <br />
          <Link to="/Clock">Try the Linear Clock</Link>
          <br />
          <a
            href="https://github.com/GallantJoseph/JosephGallant_Portfolio"
            target="_blank"
          >
            GitHub Project
          </a>
          <span> (this Website)</span>
        </p>
        <img src={LinearClockImg} alt="Screenshot of Linear Clock Application in React" />
      </div>
      <div className="content-box">
        <h3>Codebrew PC Builder</h3>
        <p className="project-description">
          Our third Sprint website project from Keyin College.
          You can view and order individual PC components, and select
          components for a PC build. It was our first project in
          <br />
          <a
            href="https://github.com/GallantJoseph/Final_Sprint-S2"
            target="_blank"
          >
            GitHub Project
          </a>
        </p>
        <img src={PCBuilderImg} alt="Screenshot of Codebrew PC Builder Website" />
      </div>
      <div className="content-box">
        <h3>Codebrew Café</h3>
        <p className="project-description">
          Our second Sprint website project from Keyin College, for a coffee
          shop. You can review items, add items to your cart, and finally, review
          and place your order.
          <br />
          <a
            href="https://github.com/GallantJoseph/Midterm_Sprint-S2"
            target="_blank"
          >
            GitHub Project
          </a>
        </p>
        <img src={CodeBrewCoffeeImg} alt="Screenshot of Codebrew Café Website" />
      </div>
    </section>
  );
};
export default Projects;
