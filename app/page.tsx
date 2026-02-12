import Hero from '@/components/Hero';
import About from '@/components/About';
import Timeline from '@/components/Timeline';
import Projects from '@/components/Projects';
import Testimonial from '@/components/Testimonial';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MouseGradient from '@/components/MouseGradient';

export default function Home() {
    return (
        <main className="min-h-screen relative">
            <MouseGradient />
            <Hero />
            <About />
            <Timeline />
            <Projects />
            <Testimonial />
            <Contact />
            <Footer />
        </main>
    );
}
