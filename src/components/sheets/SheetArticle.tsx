import type { SheetPayload } from "@/types/content";
import { imageUrl } from "@/data/catalog";
import { ImageCarousel, type CarouselImage } from "./ImageCarousel";

type SheetArticleProps = {
  details: SheetPayload;
};

function formatProjectDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function SheetArticle({ details }: SheetArticleProps) {
  const gallery: CarouselImage[] = (details.gallery ?? []).map(({ file, alt }) => ({
    src: imageUrl(file),
    alt,
  }));
  const editorial = gallery[1] ?? gallery[0];

  return (
    <div className="body-article short w-richtext">
      {details.project ? (
        <table className="work-project-details">
          <caption>Project Details</caption>
          <tbody>
            <tr>
              <th scope="row">Staff</th>
              <td>{details.project.staff}</td>
            </tr>
            <tr>
              <th scope="row">Date completed</th>
              <td>
                <time dateTime={details.project.date}>{formatProjectDate(details.project.date)}</time>
              </td>
            </tr>
            <tr>
              <th scope="row">Work completed</th>
              <td>{details.project.summary}</td>
            </tr>
          </tbody>
        </table>
      ) : null}
      <p>{details.overview}</p>
      {editorial ? (
        <figure className="service-sheet-editorial">
          <img src={editorial.src} alt={editorial.alt} loading="lazy" />
        </figure>
      ) : null}
      {details.sections.map((section) => (
        <div key={section.title}>
          <h3>{section.title}</h3>
          {"items" in section ? (
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>{section.text}</p>
          )}
        </div>
      ))}
      {details.preparation ? (
        <>
          <h3>Planning your print</h3>
          <p>{details.preparation}</p>
        </>
      ) : null}
      {gallery.length ? <ImageCarousel key={gallery.map((item) => item.src).join("|")} images={gallery} /> : null}
    </div>
  );
}