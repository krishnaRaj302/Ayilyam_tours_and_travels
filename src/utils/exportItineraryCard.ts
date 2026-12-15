export interface ItineraryExportPayload {
  destinations: string;
  vehicle: string;
  duration: string;
  startDate?: string;
  pickup: string;
  dropoff?: string;
  passengers: number;
  customerName?: string;
  notes?: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : ['-'];
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Generates a high-resolution PNG boarding-pass itinerary card (`Ayilyam-Tour-Quote.png`)
 * using pure HTML5 Canvas so WhatsApp group sharing never fails due to external font CORS.
 */
export async function downloadItineraryCardPng(data: ItineraryExportPayload): Promise<void> {
  const W = 1080;
  const rows: { label: string; value: string }[] = [
    { label: 'DESTINATIONS', value: data.destinations },
    { label: 'VEHICLE', value: data.vehicle },
    { label: 'DURATION', value: data.duration },
  ];

  if (data.startDate) rows.push({ label: 'START DATE', value: data.startDate });
  rows.push({ label: 'PICKUP', value: data.pickup });
  if (data.dropoff) rows.push({ label: 'DROP-OFF', value: data.dropoff });
  rows.push({ label: 'PASSENGERS', value: `${data.passengers} Travelers` });
  if (data.customerName) rows.push({ label: 'GROUP LEADER', value: data.customerName });
  if (data.notes) rows.push({ label: 'NOTES', value: data.notes });

  // Measure height dynamically so long text wraps cleanly without clipping
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  if (!mctx) return;
  mctx.font = '600 28px "DM Sans", "Segoe UI", sans-serif';

  const rowBlocks = rows.map((row) => {
    const wrapped = wrapTextLines(mctx, row.value, 540);
    const height = Math.max(58, wrapped.length * 36 + 26);
    return { ...row, wrapped, height };
  });

  const rowsTotalHeight = rowBlocks.reduce((acc, r) => acc + r.height, 0);
  const H = 430 + rowsTotalHeight + 210;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Outer warm cream frame
  ctx.fillStyle = '#F6F4EE';
  ctx.fillRect(0, 0, W, H);

  // Main deep forest-green boarding pass container
  const pad = 44;
  const cardX = pad;
  const cardY = pad;
  const cardW = W - pad * 2;
  const cardH = H - pad * 2;

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 42);
  const bgGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  bgGrad.addColorStop(0, '#0B2B1C');
  bgGrad.addColorStop(0.5, '#123D29');
  bgGrad.addColorStop(1, '#082216');
  ctx.fillStyle = bgGrad;
  ctx.fill();
  ctx.restore();

  // Subtle gold hairline border
  ctx.save();
  drawRoundedRect(ctx, cardX + 14, cardY + 14, cardW - 28, cardH - 28, 32);
  ctx.strokeStyle = 'rgba(198, 161, 91, 0.38)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Header band
  const headerTop = cardY + 72;
  ctx.fillStyle = '#C6A15B';
  ctx.font = '700 21px "DM Sans", "Segoe UI", sans-serif';
  ctx.fillText('AYILYAM TOURS & TRAVELS  •  YOUR CUSTOM ITINERARY', cardX + 54, headerTop);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 54px Georgia, "Playfair Display", serif';
  ctx.fillText('Ayilyam Bespoke Tour', cardX + 54, headerTop + 68);

  ctx.fillStyle = 'rgba(248, 245, 239, 0.72)';
  ctx.font = '500 22px "DM Sans", "Segoe UI", sans-serif';
  ctx.fillText('Calicut • Balussery • Thiruvambady • Thambalamanna', cardX + 54, headerTop + 112);

  // Load and draw circular crest logo on top-right
  const logoImg = await loadImage('/images/logo-mark.png');
  if (logoImg) {
    const lx = cardX + cardW - 160;
    const ly = cardY + 62;
    const lr = 54;
    ctx.save();
    ctx.beginPath();
    ctx.arc(lx + lr, ly + lr, lr + 3, 0, Math.PI * 2);
    ctx.fillStyle = '#C6A15B';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lx + lr, ly + lr, lr, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(logoImg, lx, ly, lr * 2, lr * 2);
    ctx.restore();
  }

  // Perforated ticket divider with cream side notches
  const notchY = cardY + 286;
  ctx.fillStyle = '#F6F4EE';
  ctx.beginPath();
  ctx.arc(cardX, notchY, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cardX + cardW, notchY, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = 'rgba(198, 161, 91, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 44, notchY);
  ctx.lineTo(cardX + cardW - 44, notchY);
  ctx.stroke();
  ctx.restore();

  // Draw itinerary summary rows
  let cursorY = notchY + 62;
  for (let i = 0; i < rowBlocks.length; i++) {
    const r = rowBlocks[i];
    ctx.fillStyle = '#DFC082';
    ctx.font = '700 20px "DM Sans", "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(r.label, cardX + 54, cursorY);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 28px "DM Sans", "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    r.wrapped.forEach((line, lineIdx) => {
      ctx.fillText(line, cardX + cardW - 54, cursorY + lineIdx * 36);
    });

    cursorY += r.height;
    if (i < rowBlocks.length - 1) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cardX + 54, cursorY - 16);
      ctx.lineTo(cardX + cardW - 54, cursorY - 16);
      ctx.stroke();
    }
  }

  // Footer contact strip inside card
  const footerY = cardY + cardH - 120;
  drawRoundedRect(ctx, cardX + 44, footerY, cardW - 88, 84, 20);
  ctx.fillStyle = 'rgba(198, 161, 91, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(198, 161, 91, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#DFC082';
  ctx.font = '700 21px "DM Sans", "Segoe UI", sans-serif';
  ctx.fillText(
    'BOOK ON WHATSAPP:  THIRUVAMBADY +91 75598 28994   |   BALUSSERY +91 99471 21238',
    W / 2,
    footerY + 36
  );
  ctx.fillStyle = 'rgba(248, 245, 239, 0.78)';
  ctx.font = '500 18px "DM Sans", "Segoe UI", sans-serif';
  ctx.fillText('Travel With Comfort, Arrive with Style  •  @Ayilyam_tours_and_travels', W / 2, footerY + 66);

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'Ayilyam-Tour-Quote.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
