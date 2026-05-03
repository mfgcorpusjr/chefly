import { Outlet } from "react-router";

import Navbar from "@/components/Navbar";
import Container from "@/components/Container";

export default function Layout() {
  return (
    <main>
      <Navbar />

      <Container>
        <Outlet />
      </Container>
    </main>
  );
}
