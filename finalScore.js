function finalScore(omr){
    let score = 0;
    if(typeof omr !== 'object' || omr === null) {
        return "Invalid";
    } else {
        const {right, wrong, skip} = omr;

        if(typeof right !== 'number' || typeof wrong !== 'number' || typeof skip !== 'number' || right < 0 || wrong < 0 || skip < 0 || (right + wrong + skip) !== 100) {
            return "Invalid";
        }

        score += right * 1;
        score -= wrong * 0.5;
        // Skipped questions do not affect the score

        console.log(`Final Score: ${score}`);
        return Math.round(score);
    }
    
}


let student1 = {right: 80, wrong: 20, skip: 40};
finalScore(student1);
