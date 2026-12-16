import { MapPin } from "lucide-react";

import vuong_img_1 from "../assets/vuong_3.png";
import "./style/Intro.css";

export default function Intro() {
  return (
    <section className="intro-hero" aria-labelledby="intro-title">
      <header className="intro-hero__heading">
        <p className="intro-hero__greeting">Xin chào, mình là</p>

        <h1 id="intro-title" className="intro-hero__name">
          Chế Vương
        </h1>

        <p className="intro-hero__position">Fullstack Developer</p>
      </header>

      <div className="intro-hero__portrait">
        <img
          src={vuong_img_1}
          alt="Chân dung Chế Vương"
          fetchPriority="high"
        />
      </div>

      <div className="intro-hero__details">

        <div className="intro-hero__contact">
          <p className="intro-hero__location">
            <MapPin size={16} aria-hidden="true" />
            <span>TP. Hồ Chí Minh, Việt Nam</span>
          </p>

          <a href="https://zalo.me/0346297372">Zalo 0346297372</a>
          <a href="mailto:vuongvuong2807@gmail.com">
            vuongvuong2807@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}