const welcomeTemplate = (name) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <title>Welcome Email</title>
  </head>

  <body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">
    
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8; padding:20px 0;">
      <tr>
        <td align="center">

          <!-- Main Container -->
          <table width="600" cellpadding="0" cellspacing="0" 
                 style="background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">

            <!-- Header -->
            <tr>
              <td style="background:#4CAF50; padding:20px; text-align:center;">
                <h1 style="color:#ffffff; margin:0;">🎉 Welcome to LeadSoft</h1>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:30px; color:#333333;">

                <h2 style="margin-top:0;">Hi ${name},</h2>

                <p style="font-size:16px; line-height:1.6;">
                  Your account has been successfully created. We're excited to have you onboard!
                </p>

                <p style="font-size:16px; line-height:1.6;">
                  Start your journey towards placement success with our structured programs, coding practice, and live sessions.
                </p>

                <!-- CTA Button -->
                <div style="text-align:center; margin:30px 0;">
                  <a href="https://yourwebsite.com"
                     style="background:#4CAF50; color:#ffffff; padding:12px 25px; 
                            text-decoration:none; font-size:16px; border-radius:5px; display:inline-block;">
                    🚀 Get Started
                  </a>
                </div>

                <p style="font-size:14px; color:#777;">
                  If you have any questions, feel free to reply to this email.
                </p>

              </td>
            </tr>

            <!-- Divider -->
            <tr>
              <td style="border-top:1px solid #eeeeee;"></td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:20px; text-align:center; font-size:12px; color:#999;">
                © 2026 LeadSoft Placement Academy <br/>
                All Rights Reserved
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
};

module.exports = welcomeTemplate;