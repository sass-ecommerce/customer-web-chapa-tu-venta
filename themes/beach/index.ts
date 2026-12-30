import "./theme.css";
import type { StoreTheme } from "@/themes/types";
import { BeachAnnouncement } from "./announcement";
import { BeachBubbles } from "./bubbles";
import { BeachFooterMessage } from "./footer-message";
import { BeachHeroBadge } from "./hero-badge";
import { BeachScene } from "./scene";
import { BeachUmbrella } from "./umbrella";

export const beachTheme: StoreTheme = {
  id: "beach",
  slots: {
    announcement: BeachAnnouncement,
    logoAdornment: BeachUmbrella,
    heroDecoration: BeachScene,
    heroBadge: BeachHeroBadge,
    footerMessage: BeachFooterMessage,
    overlay: BeachBubbles,
  },
};
