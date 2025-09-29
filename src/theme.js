// src/theme.js
import { extendTheme } from "@chakra-ui/react";
import { menuAnatomy } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(menuAnatomy.keys);

/* ---------- MENU (multi-part) ---------- */
const darkMenu = definePartsStyle({
  list: {
    bg: "#0b0b0c",
    color: "gray.200",
    borderColor: "gray.700",
    boxShadow: "lg",
  },
  item: {
    bg: "#0b0b0c",
    color: "gray.200",
    _hover: { bg: "gray.800", color: "white" },
    _focus: { bg: "gray.800", color: "white" },
    _active: { bg: "gray.700" },
    _disabled: { opacity: 0.5, cursor: "not-allowed" },
  },
});
const Menu = defineMultiStyleConfig({ baseStyle: darkMenu });

/* ---------- THEME ---------- */
const theme = extendTheme({
  // optional, keeps Chakra in dark from the start (no system color mode)
  config: { initialColorMode: "dark", useSystemColorMode: false },

  styles: {
    global: {
      "html, body, #root": { height: "100%" },
      // Tell the browser to render built-in controls (select, inputs) in dark
      ":root": { colorScheme: "dark" },
      body: {
        bg: `
          radial-gradient(circle at top left, rgba(138,63,252,0.25), transparent 60%),
          radial-gradient(circle at bottom right, rgba(236,72,153,0.2), transparent 60%),
          #0d0d0d
        `,
        color: "gray.100",
        backgroundAttachment: "fixed",
      },

      /* Native <select> & <option> fallback styling (Chromium/Win) */
      "select, option": {
        backgroundColor: "#0b0b0c",
        color: "#e5e5e5",
      },
    },
  },

  colors: {
    brand: {
      50: "#f5e8ff",
      100: "#e3c7ff",
      200: "#d0a6ff",
      300: "#b884ff",
      400: "#a062ff",
      500: "#8a3ffc",
      600: "#7b2fec",
      700: "#6a28d1",
      800: "#541fa5",
      900: "#3a1573",
      pink: "#ec4899",
    },
  },

  components: {
    /* Menu uses the multi-style config above */
    Menu,

    /* Inputs */
    Input: {
      variants: {
        filled: {
          field: {
            bg: "#0f0f10",
            color: "gray.200",
            border: "1px solid",
            borderColor: "gray.700",
            _placeholder: { color: "gray.500" },
            _focus: {
              borderColor: "brand.500",
              boxShadow: "0 0 0 1px #8a3ffc",
              bg: "#121214",
            },
          },
        },
      },
      defaultProps: { variant: "filled" },
    },

    /* Textareas */
    Textarea: {
      variants: {
        filled: {
          bg: "#0f0f10",
          color: "gray.200",
          border: "1px solid",
          borderColor: "gray.700",
          _placeholder: { color: "gray.500" },
          _focus: {
            borderColor: "brand.500",
            boxShadow: "0 0 0 1px #8a3ffc",
            bg: "#121214",
          },
        },
      },
      defaultProps: { variant: "filled" },
    },

    /* Select (note: popup is native — we also style via global CSS above) */
    Select: {
      variants: {
        filled: {
          field: {
            bg: "#0f0f10",
            color: "gray.200",
            border: "1px solid",
            borderColor: "gray.700",
            _placeholder: { color: "gray.500" },
            _focus: {
              borderColor: "brand.500",
              boxShadow: "0 0 0 1px #8a3ffc",
              bg: "#121214",
            },
          },
          icon: { color: "gray.400" },
        },
      },
      defaultProps: { variant: "filled" },
    },

    /* Buttons */
    Button: {
      baseStyle: { rounded: "md", fontWeight: "bold" },
      variants: {
        solid: {
          bgGradient: "linear(to-r, #8a3ffc, #7b2fec)",
          color: "white",
          boxShadow: "0 8px 24px rgba(138,63,252,0.35)",
          _hover: {
            bgGradient: "linear(to-r, #7b2fec, #6a28d1)",
            boxShadow: "0 10px 28px rgba(138,63,252,0.5)",
            transform: "translateY(-1px)",
          },
          _active: { transform: "translateY(0px)" },
        },
        outline: {
          border: "2px solid",
          borderColor: "brand.500",
          color: "brand.100",
          _hover: { bg: "rgba(138,63,252,0.08)" },
        },
      },
    },

    Heading: {
      baseStyle: {
        bgGradient: "linear(to-r, #ec4899, #8a3ffc)",
        bgClip: "text",
        fontWeight: "extrabold",
      },
    },
  },
});

export default theme;
