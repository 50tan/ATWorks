// Build-time: writes public/contact.vcf and public/contact-qr.svg from src/data.js (run by predev/prebuild).
import { writeFileSync } from 'node:fs';
import QRCode from 'qrcode';
import D from '../src/data.js';

const vcard = [
  'BEGIN:VCARD', 'VERSION:3.0', 'FN:ATWorks', 'ORG:ATWorks',
  D.whatsapp && `TEL;TYPE=CELL:+${D.whatsapp}`,
  `EMAIL:${D.publicEmail}`, `URL:${D.siteUrl}`, 'END:VCARD',
].filter(Boolean).join('\r\n') + '\r\n';

writeFileSync('public/contact.vcf', vcard);
writeFileSync('public/contact-qr.svg', await QRCode.toString(vcard, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }));
