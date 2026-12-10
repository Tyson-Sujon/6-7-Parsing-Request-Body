import type { IncomingMessage } from "http";

export const bodyParse = (req: IncomingMessage) :promise<any>=>{
    //new promise akta  class
    let body = "";
    return new promise((resolve, reject) => {
        req.on("data", (chunk) => {
            body += chunk;
    });
    req.on("end", () => {
        try {
            resolve (body);
         } catch (error) {
            reject (error);
            11:20

         }
    });
    });
}  