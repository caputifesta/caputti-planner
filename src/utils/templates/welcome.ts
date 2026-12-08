export const templateEmail = `
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>¡Gracias por contactarnos!</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f4f7f7;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f4f7f7;">
      <tr>
        <td align="center" style="padding: 24px 12px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 560px; background-color: #ffffff; font-family: Arial, sans-serif; color: #1f2937;">
            <tr>
              <td style="padding: 24px; border-top: 4px solid #00bdc5;">
                <h1 style="margin: 0 0 16px; font-size: 24px; line-height: 32px;">Hola, {{name}}</h1>
                <p style="margin: 0 0 12px; font-size: 16px; line-height: 24px;">
                  Gracias por contactarnos para tu evento.
                </p>
                <p style="margin: 0; font-size: 16px; line-height: 24px;">
                  Recibimos tu solicitud y nos pondremos en contacto contigo lo antes posible.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding: 16px 24px; background-color: #eafafa; font-size: 14px; line-height: 21px;">
                <a href="https://www.instagram.com/caputifesta" style="color: #075e63; text-decoration: underline;">Caputifesta en Instagram</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
