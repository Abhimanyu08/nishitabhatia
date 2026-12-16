/** @type {import('stylelint').Config} */
export default {
  extends: ["stylelint-config-html/astro"],
  rules: {
    // Colours: no raw values anywhere, so only var(--color-*) is left
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": [
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "hwb",
      "lab",
      "lch",
      "oklab",
      "oklch",
      "color",
      "color-mix",
      "cubic-bezier",
    ],

    // No units allowed means no raw lengths, so a token is the only option
    "declaration-property-unit-allowed-list": {
      "/^(margin|padding|gap|row-gap|column-gap|scroll-margin|scroll-padding)/":
        [],
      "font-size": [],
      "/^(transition|animation)/": [],
    },

    // Only the fonts and weights we actually load
    "declaration-property-value-allowed-list": {
      "font-family": ["/^var\\(--font-/", "inherit"],
      "font-weight": ["400", "500", "700", "normal", "inherit"],
    },

    // And the *right* token family for each property
    "declaration-property-custom-property-allowed-list": {
      "/^(margin|padding|gap|row-gap|column-gap|scroll-margin|scroll-padding)/":
        ["/^--space-/", "--gutter"],
      "font-size": ["/^--step-/", "/^--text-/"],
      "/^(color|background|background-color|border-color|outline-color|fill|stroke)$/":
        ["/^--color-/"],
      "/^(transition|animation)/": ["/^--dur-/", "/^--ease-/"],
    },
  },
  overrides: [
    {
      // tokens.css is the one place raw values belong
      files: ["src/styles/tokens.css"],
      rules: {
        "color-no-hex": null,
        "color-named": null,
        "function-disallowed-list": null,
        "declaration-property-unit-allowed-list": null,
      },
    },
  ],
};
