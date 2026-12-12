/** Contact details shown in the design drawing and used for the WhatsApp link. */
export interface BuilderContact {
  whatsappNumber: string;
  whatsappDisplay: string;
  phoneDisplay: string;
  /** Starts the builder from a product instead of the default safe. */
  preset?: BuilderPreset;
  /** Product name, used in the WhatsApp message. */
  productName?: string;
  /** A saved design to restore (overrides the preset). */
  initial?: BuilderDesign;
  /** Called after every change with the full design and its readable details. */
  onChange?: (design: BuilderDesign, details: [string, string][]) => void;
}

/** Everything chosen in the builder; plain JSON so it can be saved. */
export interface BuilderDesign {
  type: BuilderPreset['type'];
  h: number;
  w: number;
  d: number;
  lock: string;
  colour: string;
  o: Record<string, unknown>;
}

/** A product's starting point: builder item type, outer size in inches, lock and drawer count. */
export interface BuilderPreset {
  type: 'safe' | 'almirah' | 'cabinet' | 'lockers' | 'table';
  h?: number;
  w?: number;
  d?: number;
  lock?: 'key' | 'dial' | 'digital' | 'hasp';
  drawers?: number;
}

/** Renders the builder into its markup; returns a cleanup function. */
export function mountBuilder(root: HTMLElement, cfg: BuilderContact): () => void;
