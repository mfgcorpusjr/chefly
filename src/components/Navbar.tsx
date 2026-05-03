import { Link } from "react-router";

import Container from "@/components/Container";

export default function Navbar() {
  return (
    <nav>
      <Container className="py-4">
        <Link to="/" className="text-xl font-black tracking-tight">
          Chefly
        </Link>
      </Container>
    </nav>
  );
}
