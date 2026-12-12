'use client';

import React, { useEffect, useRef } from 'react';
import type { BuilderContact } from './engine';
import { SANITY_DATASET, SANITY_PROJECT_ID } from '@/lib/sanity/config';
import './builder.css';

/**
 * "Design your own" builder: CSS-3D model + drag-and-drop layout board + WhatsApp drawing.
 * React renders the static shell once; the engine (engine.js) fills and drives it.
 */
export function DesignBuilder({
  contact,
  embedded = false,
  narrow = false,
  pickType = false,
}: {
  contact: BuilderContact;
  /** One column, for narrow hosts such as the admin panel form. */
  narrow?: boolean;
  /** Show the item picker even when embedded (admin panel). */
  pickType?: boolean;
  /** On a product page: h2 heading and no item picker (the product sets the item). */
  embedded?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || mounted.current) return;
    mounted.current = true;
    let cleanup: (() => void) | undefined;
    // /design?product=<slug> ("View in 3D" on a product page) starts from that product.
    const slug = contact.preset ? null : new URLSearchParams(window.location.search).get('product');
    const start = slug
      ? import('@/lib/product3d').then(({ loadProduct3d }) => loadProduct3d(slug, SANITY_PROJECT_ID, SANITY_DATASET))
      : Promise.resolve(null);
    Promise.all([import('./engine'), start]).then(([{ mountBuilder }, product]) => {
      cleanup = mountBuilder(root, product ? { ...contact, ...product } : contact);
    });
    return () => cleanup?.();
    // The builder mounts once; contact details are fixed site settings.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={narrow ? 'bld narrow' : 'bld'} ref={rootRef}>
      <div className="wrap">
        <section>
          {embedded ? (
            <h2 className="bld-title">
              See it in 3D. <span>Make it yours.</span>
            </h2>
          ) : (
            <h1>
              Design it. <span>We build it.</span>
            </h1>
          )}
          <p className="lede">
            {embedded
              ? 'This model starts at this product\'s size. Change the size, or drag drawers, lockers, shelves, hidden compartments and locks where you want them.'
              : 'Pick an item and size, then drag drawers, lockers, shelves, hidden compartments and locks exactly where you want them.'}{' '}
            Drag the model to turn it.
          </p>
          <div className="stage-card">
            <div className="stage" id="stage" role="img" aria-label="3D preview of your design. Drag to turn it.">
              <div className="floor" />
              <div className="anchor" id="anchor">
                <div className="model" id="model" />
              </div>
              <div className="hud">
                <span className="chip" id="chipType" />
                <span className="chip" id="chipLock" />
                <span className="chip dim" id="chipDims" />
              </div>
              <div className="xray-note" id="xrayNote" />
            </div>
            <div className="views" role="group" aria-label="View">
              <button type="button" data-view="closed" aria-pressed="true">
                Closed
              </button>
              <button type="button" data-view="open" aria-pressed="false">
                Open
              </button>
              <button type="button" data-view="xray" aria-pressed="false">
                X-ray: see inside
              </button>
            </div>
            <p className="hint">Drag to turn the model · tap a block on the board to edit it</p>
          </div>
        </section>

        <section className="panel">
          <div className="card" hidden={embedded && !pickType}>
            <h2>
              <b>1</b> Item
            </h2>
            <div className="types" id="types" />
          </div>
          <div className="card">
            <h2>
              <b>2</b> Size (inches)
            </h2>
            <div id="sizes" />
          </div>
          <div id="cards" className="panel" />
          <div className="card details">
            <h2>
              <b>✓</b> Design details
            </h2>
            <dl id="details" />
          </div>
          <div className="card summary" id="send">
            <h2>Your design is ready</h2>
            <p className="sum-lede">
              We send a clear drawing with every size and option, so the workshop can quote you properly.
            </p>
            {/* The drawing is generated in the browser (canvas → blob URL), so next/image does not apply. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              id="specImg"
              className="spec-img"
              alt="Drawing of your design with sizes and all options"
              width={1080}
              height={1500}
            />
            <button className="wa" id="wa" type="button">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.1-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.7-.1 1.2Z"
                />
              </svg>
              Send design on WhatsApp
            </button>
            <button className="dl" id="dl" type="button">
              Download drawing
            </button>
            <p className="fine" id="sendNote">
              The drawing and all details go to us together on WhatsApp. Final sizes and price are confirmed by the
              workshop.
            </p>
          </div>
        </section>
      </div>

      <dialog id="pasteHelp" className="ph" aria-labelledby="phTitle">
        <div className="ph-copied">
          <p className="ph-badge">✓ Drawing copied</p>
          <h3 id="phTitle">One last step in WhatsApp</h3>
          <ol>
            <li>WhatsApp has opened with your details typed in.</li>
            <li>
              Click in the message box and press <kbd>Ctrl</kbd> + <kbd>V</kbd> to add the drawing.
            </li>
            <li>
              Press <b>Send</b>. Then send the text message too.
            </li>
          </ol>
          <button className="ph-btn ghost" id="phAgain" type="button">
            Copy drawing again
          </button>
        </div>
        <div className="ph-saved" hidden>
          <p className="ph-badge">✓ Drawing downloaded</p>
          <h3>One last step in WhatsApp</h3>
          <ol>
            <li>WhatsApp has opened with your details typed in.</li>
            <li>Click the 📎 / + button and choose the downloaded drawing.</li>
            <li>
              Press <b>Send</b>.
            </li>
          </ol>
        </div>
        <button className="ph-btn" id="phClose" type="button">
          Done
        </button>
      </dialog>
    </div>
  );
}
