import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware Link (used by the language switcher)
export const { Link } = createNavigation(routing);
