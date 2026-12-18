import { Container, HomeLink } from "@/styles/NotFoundStyled";

export default function NotFound() {
  return (
    <Container>
      <h1>Page not found</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <HomeLink href="/">Back to the portfolio</HomeLink>
    </Container>
  );
}
