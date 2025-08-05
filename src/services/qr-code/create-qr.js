import prompt from 'prompt';

import promptQRCreate from '../../prompts-schema/prompot-schema-qrcode.js';

async function createQrCode() {
    prompt.get(promptQRCreate,async(err,qr) => {
        console.log(qr);
    })
    prompt.start();
}


export default createQrCode