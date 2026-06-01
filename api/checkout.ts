import type { VercelRequest, VercelResponse } from '@vercel/node';

const STRIPE_SECRET = process.env.STRIPE_SECRET_KEY || '';
const SITE_URL = process.env.VITE_SITE_URL || 'https://sadanea-modesty.vercel.app';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { items, successUrl, cancelUrl } = req.body;

    const lineItems = items.map((item: { name: string; price: number; quantity: number }) => ({
      price_data: {
        currency: 'eur',
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        'payment_method_types[]': 'card',
        'mode': 'payment',
        'success_url': successUrl || `${SITE_URL}?paiement=succes`,
        'cancel_url': cancelUrl || `${SITE_URL}?paiement=annule`,
        'line_items': JSON.stringify(lineItems),
        'shipping_address_collection[allowed_countries][]': 'FR',
        'shipping_address_collection[allowed_countries][]': 'BE',
        'shipping_address_collection[allowed_countries][]': 'CH',
        'shipping_address_collection[allowed_countries][]': 'LU',
        'shipping_address_collection[allowed_countries][]': 'GB',
        'allow_promotion_codes': 'true',
        'locale': 'fr',
      }).toString(),
    });

    const session = await response.json();

    if (session.url) {
      return res.status(200).json({ url: session.url });
    }

    return res.status(400).json({ error: 'Erreur création session Stripe', details: session });
  } catch (error) {
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
