import Link from "next/link";

export default function NotFound() {
  return (
    <section className="ph">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        <p className="prompt"><b>~/cv</b> <em>$</em> cd pagina-cautata</p>
        <h1 className="h2" style={{ fontSize: "clamp(56px, 10vw, 140px)" }}><span className="spark">404.</span></h1>
        <p className="ph-sum">Pagina nu există. Poate a fost mutată sau link-ul are o greșeală.</p>
        <Link className="btn btn-hot" href="/" style={{ marginTop: 32 }}>Înapoi acasă</Link>
      </div>
    </section>
  );
}
