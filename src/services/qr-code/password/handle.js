import permitedCharacters from './untils/permited-characters.js'


async function handle() {

    let characters = [];
    let password = '';

    const passwordLength = process.env.LENGTH;

    const allowedChars = await permitedCharacters();

    if(process.env.UPPERCASE === 'true'){
        characters.push(... "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }
    if(process.env.LOWERCASE === 'true'){
        characters.push(... "abcdefghijklmnopqrstuvwxyz");
    }
    if(process.env.NUMBERS === 'true'){
        characters.push(... "0123456789");
    }
    if(process.env.SPECIALCHARACTERS === 'true'){
        characters.push(... "!@#$%&*()_+{}");
    }


    for(let i = 0; i < passwordLength; i++){

        const index = Math.floor(Math.random() * characters.length);
        password += characters[index];

    }

    return password;
}

export default handle;