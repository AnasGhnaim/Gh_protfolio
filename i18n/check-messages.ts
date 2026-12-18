import type en from "@/messages/en.json";
import type ar from "@/messages/ar.json";

// The build fails if messages/ar.json is missing anything messages/en.json has.
// (This lives in a .ts file because .d.ts files are not type-checked here.)
type SameShapeAs<T extends typeof en> = T;
export type ArabicMessagesMatchEnglish = SameShapeAs<typeof ar>;
