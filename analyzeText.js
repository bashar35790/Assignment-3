function analyzeText(str) {
   if(typeof str !== 'string' || str.trim() === ""){
    return "Invalid";
   } else{
        const myArray = str.split(" ");
        let token = myArray.join("").length;
        let longwords = "";
        for (let word of myArray){
            if(word.length > longwords.length){
                longwords = word;
            }
        }


        return {
            longwords: longwords,
            token: token,
        };

        }          
 
   }

    

let str = "I love you";

console.log(analyzeText(str));  