import SectionHead from './SectionHead.jsx';

export default function About() {
  return (
    <section className="section relative overflow-hidden" id="about">
      <div className="wrap two-col relative grid">
        <SectionHead title="About" />
        <div className="reveal">
          <p className="body-lg">
            I work in cloud and infrastructure management at LTM in Bengaluru,
            where I maintain CMDB data and discovery models for enterprise systems.
            Outside work I research web application and AWS security as an
            independent bug bounty hunter, with rewarded disclosures at Liquid Web
            and Zoho. I also build open-source tools — including an IDOR/BOLA
            authorisation differ and an offline AWS IAM analyser — to make the
            testing I do repeatable for other engineers.
          </p>
        </div>
      </div>
    </section>
  );
}
