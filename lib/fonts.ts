import localFont from "next/font/local";

export const selina = localFont({
  src: "../public/fonts/selina/SELINA.ttf",
  variable: "--font-selina",
  display: "swap",
});

export const neueHaasGrotesk = localFont({
  src: [
    {
      path: "../public/fonts/neue_hass_grotesk_text/NeueHaasGrotText-55Roman-Trial.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/neue_hass_grotesk_text/NeueHaasGrotText-56Italic-Trial.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/neue_hass_grotesk_text/NeueHaasGrotText-65Medium-Trial.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/neue_hass_grotesk_text/NeueHaasGrotText-66MediumItalic-Trial.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/neue_hass_grotesk_text/NeueHaasGrotText-75Bold-Trial.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/neue_hass_grotesk_text/NeueHaasGrotText-76BoldItalic-Trial.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-neue-haas",
  display: "swap",
});
