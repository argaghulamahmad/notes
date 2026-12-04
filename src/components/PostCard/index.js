import Link from '@docusaurus/Link';

// Post summary used by the home page (Featured / Recent) and archive lists.
// `post` comes from the site-posts plugin (see plugins/site-posts/index.js).
export default function PostCard({post}) {
  const {title, permalink, description, formattedDate, tags} = post;
  return (
    <article className="card post-card">
      <p className="eyebrow">{formattedDate}</p>
      <h3 className="post-card__title">
        <Link to={permalink}>{title}</Link>
      </h3>
      {description && <p className="post-card__description">{description}</p>}
      {tags.length > 0 && (
        <ul className="post-card__tags">
          {tags.map((tag) => (
            <li key={tag.label}>{tag.label}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
