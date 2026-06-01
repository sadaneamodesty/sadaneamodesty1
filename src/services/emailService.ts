import emailjs from '@emailjs/browser';

const SERVICE_ID = 'service_650yvw9';
const TEMPLATE_ID = 'template_sadanea';
const PUBLIC_KEY = 'ecCuVI5tsLYI-02Jh';

export async function sendWelcomeEmail(userEmail: string, userName: string, promoCode?: string): Promise<boolean> {
  try {
    const code = promoCode || 'BIENVENUE10';

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_name: userName,
        to_email: userEmail,
        reply_to: 'sadaneamodesty@gmail.com',
        promo_code: code,
        message: `🌸 Salem Aleykoum ${userName} !

Bienvenue chez Sadanea Modesty.

Merci d'avoir cree votre compte sur notre site.

🎁 Vous beneficiez de -10% sur votre premiere commande avec le code : ${code}

A bientot,
L'equipe Sadanea Modesty`,
      },
      PUBLIC_KEY
    );

    console.log('✅ Email envoye a :', userEmail, '| Code :', code, '| Status:', response.status);
    return true;
  } catch (error) {
    console.error('❌ Erreur :', error);
    return false;
  }
}
