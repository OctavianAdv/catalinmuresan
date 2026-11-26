import NextLink from "next/link";

export default function NotFound() {
  return (
    <main className="pp-hero" style={{ minHeight: "80vh" }}>
      <div className="wrap">
        <span className="label"><b>§404</b></span>
        <h1>Pagina nu există.</h1>
        <p className="lead">Page not found.</p>
        <div className="hero-act"><NextLink className="btn btn-accent" href="/ro">Acasă / Home</NextLink></div>
      </div>
    </main>
  );
}
