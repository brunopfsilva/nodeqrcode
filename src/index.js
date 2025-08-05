import prompt from "prompt";

import promptMain from "./prompts-schema/prompt-schema-main.js";
import createQrCode from "./services/qr-code/create-qr.js";
import createPasswordQrCode from "./services/qr-code/password/create.js";

async function main (){
    prompt.get(promptMain,async(err,choose) => {
        if(choose.select == 1){
        
            const qrCreate = await createQrCode();
            console.log("Ecolheu 1 qrCode"+qrCreate) 
        
        }if(choose.select == 2){
        
            const passwordGen = await createPasswordQrCode();
            console.log("Ecolheu 2 password"+passwordGen);
        }
    })

    prompt.start();
}

main();