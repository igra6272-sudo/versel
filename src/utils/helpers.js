import { CURRENCIES, SHOP_WHATSAPP, SHOP_NAME } from '../data/constants';

export function formatPrice(priceKGS, currency) {
  const c = CURRENCIES[currency];
  const converted = priceKGS * c.rate;
  if (currency === "USD") {
    return "$" + converted.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  if (currency === "RUB") {
    return Math.round(converted).toLocaleString("ru-RU") + " ₽";
  }
  return Math.round(converted).toLocaleString("ru-RU") + " с";
}

export function sendWhatsAppOrder(cart, user, currency = "KGS") {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const date = new Date().toLocaleString("ru-RU");
  let msg = `🛒 *ЖАҢЫ ЗАКАЗ — ${SHOP_NAME}*\n`;
  msg += `📅 ${date}\n\n`;
  if (user) {
    msg += `👤 *Кардар:* ${user.name}\n`;
    if (user.phone) msg += `📞 *Телефон:* ${user.phone}\n`;
    msg += `✉️ *Email:* ${user.email}\n\n`;
  } else {
    msg += `👤 *Кардар:* Кирбеген колдонуучу\n\n`;
  }
  msg += `📦 *Заказдалган товарлар:*\n`;
  cart.forEach((item, i) => {
    msg += `${i + 1}. ${item.title}`;
    if (item.size) msg += ` (${item.size})`;
    msg += ` × ${item.qty} шт. = ${formatPrice(item.price * item.qty, currency)}\n`;
  });
  msg += `\n💰 *ИТОГО: ${formatPrice(total, currency)}*`;
  msg += `\n\n✅ Заказ кабыл алуу үчүн кардар менен байланышыңыз!`;
  const phone = SHOP_WHATSAPP.replace(/[^0-9]/g, "");
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

export const _e = d => btoa(unescape(encodeURIComponent(JSON.stringify(d))));
export const _d = s => { try { return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch { return null; } };
