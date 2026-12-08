import { contents } from "../data/contents";
import { Card } from "./ui/card";
import { ImageMagnifier } from "./ui/magnifier";

export default function ContentsCard({
  onOnlineMaterial,
  isAuthenticated,
  canAccessAssignments,
  onAssignments,
  onLoginRequired,
  onCertificate,
}) {
  const getClickHandler = (contentId) => {
    if (contentId === 1) return onOnlineMaterial;
    if (contentId === 2) {
      if (!isAuthenticated) return onLoginRequired;
      if (canAccessAssignments) return onAssignments;
    }
    if (contentId === 3) return onCertificate;
    return undefined;
  };

  return (
    <div className="why-dibiedu grid flex-col gap-5">
      <div className="description">
        <h1 className="text-3xl mb-2">
          <strong>Why Choose EduLearn?</strong>
        </h1>
        <p>
          Our platform is designed to provide a seamless and effective learning
          expirience, ensuring you gain the skills you need to succed.
        </p>
      </div>
      <div className="why-dibiedu-container grid-cols-1 sm:grid-cols-3 grid gap-5 ">
        {contents.map((content) => (
          <Card
            key={content.id}
            icon={<ImageMagnifier src={content.icon} alt={content.alt} />}
            title={content.title}
            desc={content.desc}
            onClick={getClickHandler(content.id)}
          />
        ))}
      </div>
    </div>
  );
}
