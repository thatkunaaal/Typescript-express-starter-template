import dotenv from "dotenv";

type ServerConfig = {
    PORT : number
}

function loadEnv(){
    dotenv.config();
    console.log(`Dotenv variables are loaded into the process.env`);
    console.log(`PORT: ${process.env.PORT}`)
}

loadEnv();


export const serverConfig: ServerConfig = {
    PORT : Number(process.env.PORT) || 3000
}