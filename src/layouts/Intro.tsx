import { MapPin } from "lucide-react";

import portrait from "../assets/vuong_3.png";
import "./style/Intro.css";

const content = {
  vi: {
    greeting: "Xin chào, mình là",
    portraitAlt: "Chân dung Chế Vương",
    location: "TP. Hồ Chí Minh, Việt Nam",
    languageLabel: "Chọn ngôn ngữ",
  },
  en: {
    greeting: "Hi, I’m",
    portraitAlt: "Portrait of Chế Vương",
    location: "Ho Chi Minh City, Vietnam",
    languageLabel: "Choose language",
  },
};

type Language = keyof typeof content;

type IntroProps = {
  language: Language;
};

export default function Intro({ language }: IntroProps) {
  const text = content[language];

  return (
    <section className="intro-hero" aria-labelledby="intro-title">


      <header className="intro-hero__heading">
        <p className="intro-hero__greeting">{text.greeting}</p>

        <h1 id="intro-title" className="intro-hero__name">
          Chế Vương
        </h1>

        <p className="intro-hero__position" lang="en">
          Fullstack Developer
        </p>
      </header>

      <div className="intro-hero__portrait">
        <img src={portrait} alt={text.portraitAlt} fetchPriority="high" />
      </div>

      <div className="intro-hero__details">
        <div className="intro-hero__contact">
          <p className="intro-hero__location">
            <MapPin size={16} aria-hidden="true" />
            <span>{text.location}</span>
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