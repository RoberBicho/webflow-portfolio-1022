import { Container } from '@/components/layout/Container';

/** Página 404 (← legacy/error404.html: .subpage-header.ui). */
export default function NotFound() {
  return (
    <div className="subpage-header ui">
      <Container>
        <h2 className="subpage-title">
          <strong>Sorry! </strong>. Página no encontrada
        </h2>
      </Container>
    </div>
  );
}
