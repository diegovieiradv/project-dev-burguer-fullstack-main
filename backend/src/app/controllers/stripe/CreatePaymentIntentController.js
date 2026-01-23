// ❌ Stripe desativado em ambiente de desenvolvimento
// import Stripe from 'stripe';

import * as yup from 'yup';
import 'dotenv/config';

// ❌ Não inicializa Stripe sem chave secreta
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const calculateOrderAmount = (items) => {
  const total = items.reduce((acc, current) => {
    return acc + current.price * current.quantity;
  }, 0);

  return total;
};

const CreatePaymentIntentController = {
  async store(request, response) {
    const schema = yup.object({
      products: yup
        .array()
        .required()
        .of(
          yup.object({
            id: yup.number().required(),
            quantity: yup.number().required(),
            price: yup.number().required(),
          })
        ),
    });

    try {
      await schema.validate(request.body, { abortEarly: false });
    } catch (error) {
      return response.status(400).json({ error: error.errors });
    }

    const { products } = request.body;
    const amount = calculateOrderAmount(products);

    // 🚫 Pagamento desabilitado no ambiente local
    return response.status(501).json({
      message: 'Pagamento desabilitado em ambiente de desenvolvimento',
      amount,
    });
  },
};

export default CreatePaymentIntentController;
