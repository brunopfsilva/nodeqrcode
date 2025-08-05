

async function permitedCharacters(){

    let permitedCharacters = [];

    if(process.env.UPPERCASE === 'true'){
        permitedCharacters.push(... "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }
    if(process.env.LOWERCASE === 'true'){
        permitedCharacters.push(... "abcdefghijklmnopqrstuvwxyz");
    }
    if(process.env.NUMBERS === 'true'){
        permitedCharacters.push(... "0123456789");
    }
    if(process.env.SPECIALCHARACTERS === 'true'){
        permitedCharacters.push(... "!@#$%&*()_+{}");
    }

    return permitedCharacters;
}

export default permitedCharacters;