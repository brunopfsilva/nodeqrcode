import chalk from 'chalk';
import handle from './handle.js';




async function createPasswordQrCode() {
    console.log(chalk.green('Criando qr code de senha...'));

    const passWord = await handle();

    console.log(chalk.green('Senha criada: ' + passWord));
}

export default createPasswordQrCode;