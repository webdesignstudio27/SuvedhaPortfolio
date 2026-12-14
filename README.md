# Suvedha Portfolio — Gmail SMTP contact form

The portfolio frontend is kept as supplied. The contact endpoint now sends submitted messages to `sivasuvedha@gmail.com` using Gmail SMTP and PHPMailer. No database is used.

## Run locally with VS Code and XAMPP

1. Extract this folder into `C:\xampp\htdocs\SuvedhaPortfolio`.
2. Start **Apache** in XAMPP. MySQL is not needed.
3. Open this folder in VS Code and open Terminal at the project root.
4. Install Composer if it is not already installed, then run:

   ```bash
   composer install
   ```

5. Open `api/mail-config.php` and set `SMTP_USERNAME` to the Gmail account that will send the email, and `SMTP_PASSWORD` to that account's 16-character Google App Password.
6. Open `http://localhost/SuvedhaPortfolio/` and submit a test message.

## Gmail setup

- Enable 2-Step Verification on the Gmail account used to send mail.
- Create an App Password at https://myaccount.google.com/apppasswords.
- Put that App Password in `SMTP_PASSWORD`. Do not use your normal Gmail password.
- Messages are delivered to `sivasuvedha@gmail.com`. Visitors do not need a password or Gmail account.

The SMTP password is a private server-side setting. Do not share it, commit it to a public Git repository, or put it in JavaScript/HTML. `api/.htaccess` blocks direct web access to `mail-config.php` on Apache.

## Notes

- No MySQL/database is required.
- VS Code Live Server does not execute PHP; use XAMPP Apache.
- If SMTP cannot connect locally, check that your network/firewall allows outbound SMTP on port 587.
