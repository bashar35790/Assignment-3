function validOtp(otp) {
   if(typeof otp === 'string' && otp.length === 8 && otp.startsWith('ph-')) {
     return true;
   } 
   
   else {
         if(typeof otp !== 'string') {
           return "Invalid";
         }else{

             return false;
         }
   }
}

const otp1 = 12345678;
const otp2 = "ph-12345";

console.log(`Is OTP1 valid? ${validOtp(otp1)}`); // Expected output: true
console.log(`Is OTP2 valid? ${validOtp(otp2)}`); // Expected output: false