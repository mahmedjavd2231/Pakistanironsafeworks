/** Contact details shown in the design drawing and used for the WhatsApp link. */
export interface BuilderContact {
  whatsappNumber: string;
  whatsappDisplay: string;
  phoneDisplay: string;
}

/** Renders the builder into its markup; returns a cleanup function. */
export function mountBuilder(root: HTMLElement, cfg: BuilderContact): () => void;
