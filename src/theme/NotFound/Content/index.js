import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';

// Custom 404 body, rendered inside the site Layout (header and footer stay).
export default function NotFoundContent() {
  return (
    <div className="max-w-app notfound">
      <Heading as="h1">Halaman tidak ditemukan</Heading>
      <p>Link ini mungkin sudah pindah atau salah ketik.</p>
      <p>
        <Link className="button button--lg" to="/">
          Kembali ke home
        </Link>
      </p>
    </div>
  );
}
