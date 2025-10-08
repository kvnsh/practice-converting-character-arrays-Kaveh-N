/*Instructions
You are working as a software engineer for a secret agency that needs a way to encrypt and decrypt messages. The agency communicates using character
arrays instead of plain text to ensure the messages are secure.*/

/*Tasks
Task 1: Decode the Following Reversed Messages- Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and arrays dynamically. Then log the messages.
1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC" */

let statement1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let reversedStatement1 = statement1.split('').reverse().join('');
console.log(reversedStatement1);

//2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB"
let statement2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let reveresedStatement2 = statement2.split('').reverse().join('');
console.log(reveresedStatement2);

//3. Message 3: "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI.lanoisseforp a ekil leef ot evah t'nod uoY"
let statement3 =  "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI.lanoisseforp a ekil leef ot evah t'nod uoY";
let reveresedStatement3 = statement3.split('').reverse().join('');
console.log(reveresedStatement3);

//4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ"
let statement4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let reveresedStatement4 = statement4.split('').reverse().join('');
console.log(reveresedStatement4);

//Task 2: Write your own reverse messages
//1. First, write your own short messages of inspiration (without reversing them).
let myStatement = "Sometimes I fail in coding, but when I take a rest, clear my mind, and start again, I realize that I can handle the situation and make the code even better than before. It\’s amazing,keep going!"
console.log(myStatement);

//2. Then, use .split(''), reverse.(‘’) and .join('') to convert messages between strings and arrays dynamically so that you have a reverse output.
let reveresedMyStatement = myStatement.split('').reverse().join('');

//3. Then log the messages.
console.log(reveresedMyStatement);