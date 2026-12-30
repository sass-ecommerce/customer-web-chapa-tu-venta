import "./theme.css";
import type { StoreTheme } from "@/themes/types";
import { NewYearAnnouncement } from "./announcement";
import { NewYearConfetti } from "./confetti";
import { NewYearFireworks } from "./fireworks";
import { NewYearFooterMessage } from "./footer-message";
import { NewYearHeroBadge } from "./hero-badge";
import { NewYearPartyHat } from "./party-hat";

export const newYearTheme: StoreTheme = {
  id: "new-year",
  slots: {
    announcement: NewYearAnnouncement,
    logoAdornment: NewYearPartyHat,
    heroDecoration: NewYearFireworks,
    heroBadge: NewYearHeroBadge,
    footerMessage: NewYearFooterMessage,
    overlay: NewYearConfetti,
  },
};
