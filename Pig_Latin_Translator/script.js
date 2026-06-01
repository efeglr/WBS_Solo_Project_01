// get User Input
let user_input = process.argv.slice(2);
const VOWELS = ["a","e","i","o","u"]
const result = user_input.map(element => {
    if (!VOWELS.includes(element[0]) && VOWELS.includes(element[1])){
        const firstLetter = element[0];
        let new_word = element.substring(1);
        new_word += firstLetter;
        new_word += "ay";
        return new_word;
    }
    else if(!VOWELS.includes(element[0]) && !VOWELS.includes(element[1])){
        const firstLetter = element[0];
        const secondLetter = element[1];
        let new_word = element.substring(2);
        new_word += firstLetter;
        new_word += secondLetter;
        new_word += "ay";
        
        return new_word;
    }
    else if (VOWELS.includes(element[0])){
        element += "way";
        return element;
    }
});
 
console.log(result.join(" "));
