tsParticles.load("tsparticles", {
    particles: {
      color: { value: "#fff" },
      move: {
        direction: "bottom",
        enable: true,
        outModes: "out",
        speed: 2.5
      },
      number: {
        density: {
          enable: true,
          area: 800
        },
        value: 200
      },
      opacity: {
        value: 0.7,
        random: true,
      },
      shape: {
        type: "circle"
      },
      size: {
        value: 7,
        random: true,
      },
      wobble: {
        enable: true,
        distance: 10,
        speed: 10
      },
      zIndex: {
        value: { min: 0, max: 100 }
      }
    }
  });