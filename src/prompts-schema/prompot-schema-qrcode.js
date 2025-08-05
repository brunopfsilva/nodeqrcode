import chalk from "chalk"

const promptQRCreate = [
    {
        name: "link",
        description: chalk.yellow("Insira o link para gerar o QR CODE"),
        required: true
    },
    {
        name: "type",
        description: chalk.yellow(`
            Insira o tipo do QR CODE 
            (1 - Link, 2 - Texto, 3 - Imagem, 4 - Video, 5 - Audio, 6 - Documento, 7 - Outro`),
        required: true,
        pattern: /^[1-7]+$/,
        message: chalk.red("Escolha apenas entre 1 e 7"),
    },
   ]

export default promptQRCreate