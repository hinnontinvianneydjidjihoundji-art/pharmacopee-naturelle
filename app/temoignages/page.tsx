import { testimonials } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import PageHero from "@/components/PageHero";

export default function TestimonialsPage() {
  return (
    <main>
      <Header />

      <PageHero eyebrow="TÉMOIGNAGES" title="Ils partagent leur expérience">
        <p>
          Découvrez les témoignages vidéo de nos clients.
        </p>
      </PageHero>

      <section className="section">
        <div className="container testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="video-card" key={testimonial.id}>
              <div className="video-placeholder" style={{ padding: 0, overflow: "hidden" }}>
                {testimonial.video ? (
                  <video
                    controls
                    controlsList="nodownload noremoteplayback"
                    disablePictureInPicture
                    playsInline
                    preload="metadata"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  >
                    <source src={testimonial.video} type="video/mp4" />
                    Votre navigateur ne prend pas en charge la lecture vidéo.
                  </video>
                ) : (
                  <span>Vidéo à intégrer</span>
                )}
              </div>

              <div className="video-body">
                <small>
                  📍 {testimonial.city} · 🌿 {testimonial.product}
                </small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
