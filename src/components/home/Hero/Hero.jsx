import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";
import Container from "../../common/Container";

const Hero = () => {
  return (
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#0D0D0D]
      "
    >
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            left-[-180px]
            top-24
            h-[420px]
            w-[420px]
            rounded-full
            bg-[#D4AF37]/10
            blur-[150px]
          "
        />

        <div
          className="
            absolute
            right-[-120px]
            bottom-[-120px]
            h-[450px]
            w-[450px]
            rounded-full
            bg-[#8B1E1E]/20
            blur-[180px]
          "
        />
      </div>

      <Container
        className="
          relative
          grid
          min-h-screen
          items-center
          gap-20
          lg:grid-cols-2
        "
      >
        <HeroContent />

        <HeroImage />
      </Container>

      <ScrollIndicator />
    </section>
  );
};

export default Hero;