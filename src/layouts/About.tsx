const content = {
  vi: {
    title: "GIỚI THIỆU",
    greeting: "Xin chào, mình là",
    introduction:
      "Mình có niềm đam mê rất lớn với việc chuyển đổi số và phát triển hệ thống, đặc biệt là phát triển ứng dụng web cho các thương hiệu và doanh nghiệp. Việc phát triển hệ thống giúp các đơn vị tối ưu quy trình để công việc diễn ra trơn tru và hiệu quả hơn. Đồng thời, mình cũng có cơ hội học hỏi nhiều điều về cách từng thương hiệu và doanh vận hành trong quá trình xây dựng hệ thống.",
    educationLead: "Mình học ngành",
    field: "Công nghệ Thông tin",
    majorLead: "chuyên ngành",
    major: "Hệ thống Thông tin",
    school: "tại Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh.",
    interests:
      "Ngoài lập trình, mình thích chơi bóng đá, tập gym, nghe nhạc indie và khám phá những quán cà phê.",
  },
  en: {
    title: "ABOUT ME",
    greeting: "Hi, I’m",
    introduction:
      "I’m passionate about digital transformation and software development, especially building web applications for brands and businesses. I enjoy helping teams streamline their workflows and learning how they operate along the way.",
    educationLead: "",
    field: "Information Technology major",
    majorLead: "with a specialization in",
    major: "Information Systems",
    school: "at Ho Chi Minh City University of Technology and Engineering.",
    interests:
      "Outside of coding, I enjoy playing football, working out, listening to indie music, and exploring cafés.",
  },
};

type AboutProps = {
  language: keyof typeof content;
};

export default function About({ language }: AboutProps) {
  const text = content[language];

  return (
    <section id="about" className="portfolio-section">
      <h2 className="section-title">{text.title}</h2>

      <p>
        {text.greeting} <strong>Chế Vương</strong>. {text.introduction}
      </p>

      <p>
        {text.educationLead} <strong>{text.field}</strong>, {text.majorLead}{" "}
        <strong>{text.major}</strong> {text.school}
      </p>

      <p>{text.interests}</p>
    </section>
  );
}