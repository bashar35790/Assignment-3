function gonoVote(array) {
    if(typeof array !== 'undefined' && Array.isArray(array)){
        let ha =0;
        let na =0;
        for(let vote of array){
            if(vote === 'ha'){
                ha ++;
            }else if(vote === 'na'){
                na++;
            }
        }
        
        if(ha>na){
            console.log("true");
            return true;
        }else if(ha === na){
            console.log("equal");
            return "equal";
        }else{
            return false;
        }
    }else{
        console.log("Invalid");
        return "Invalid";

    }
    
}

// const array = ['ha', 'ha', 'na', 'na'];
const array = "ha, na"
gonoVote(array);