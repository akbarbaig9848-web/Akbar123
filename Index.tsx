import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Baig Akbar. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground/70 mt-2">
            Built with passion and modern web technologies
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
