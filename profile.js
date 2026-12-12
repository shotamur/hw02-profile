//This is a profile card for James who is a cyclist
const firstName = "James";
const lastName  = "Bond";
let age = 55;
let rideLaps = 1;
let rideHours = 1;
let drinkPosion = false;
//One hours is needed to ride one lap
console.log(`${firstName} ${lastName} is a professional cyclist. He's latest performance is:
    ${rideLaps} laps in ${rideHours}h, though he is ${age}.
    He does this with additional help: ${drinkPosion}`);
//Increasing number of laps; James drinks posion
rideHours = 2;
drinkPosion = true;
console.log(`After drinking magic posion, ${firstName} rode:
    ${rideLaps} in ${rideHours}h.
    He did this with additional help: ${drinkPosion}`);


    console.log(typeof firstName);
    console.log(typeof age);
    console.log(typeof drinkPosion);


