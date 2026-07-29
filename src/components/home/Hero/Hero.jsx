import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";
import Container from "../../common/Container";

const Hero = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#0B0B0B]
      "
    >
      {/* Ambient Glow */}

      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
            absolute
            -left-32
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
            -right-24
            bottom-0

            h-[500px]
            w-[500px]

            rounded-full
            bg-[#8B1E1E]/20

            blur-[180px]
          "
        />

      </div>

      <Container
        className="
          relative
          z-10

          grid
          grid-cols-1
          lg:grid-cols-2

          items-center

          gap-20
          lg:gap-24

          min-h-screen

          pt-40
          pb-20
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