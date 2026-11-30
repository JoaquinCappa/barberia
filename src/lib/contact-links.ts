/**
 * Arma un link de WhatsApp a partir de un teléfono argentino escrito como sea
 * ("0261 681-6018", "+54 9 261 681 6018", "2616816018").
 * No resuelve el "15" de los números viejos: si el negocio lo cargó así,
 * conviene corregirlo en el panel.
 */
export function whatsappLink(phone: string, text?: string): string | null {
  let digits = phone.replace(/\D/g, "");
  if (!digits) return null;

  if (digits.startsWith("549")) {
    // ya está en formato internacional para celulares
  } else if (digits.startsWith("54")) {
    digits = `549${digits.slice(2)}`;
  } else {
    digits = `549${digits.replace(/^0+/, "")}`;
  }

  if (digits.length < 12) return null;

  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${digits}${query}`;
}

export function mapsLink(address: string, city = "Mendoza, Argentina"): string {
  const q = /mendoza|argentina/i.test(address) ? address : `${address}, ${city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
