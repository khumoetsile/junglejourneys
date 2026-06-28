import "dotenv/config";
import nodemailer from "nodemailer";

const configs = [
  { host: process.env.SMTP_HOST, port: 465, secure: true, label: "env host :465 SSL" },
  { host: process.env.SMTP_HOST, port: 587, secure: false, label: "env host :587 STARTTLS" },
  { host: "127.0.0.1", port: 465, secure: true, label: "localhost :465 SSL" },
  { host: "127.0.0.1", port: 587, secure: false, label: "localhost :587 STARTTLS" },
  { host: "localhost", port: 25, secure: false, label: "localhost :25" },
];

for (const cfg of configs) {
  if (!cfg.host) continue;
  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
    tls: { rejectUnauthorized: false },
  });

  process.stdout.write(`Testing ${cfg.label} ... `);
  try {
    await transporter.verify();
    console.log("OK");
  } catch (err) {
    console.log(`FAIL (${err.code ?? err.message})`);
  }
}
