let raceNumber = Math.floor(Math.random() * 1000);
var earlyRegistration = true;
var runnerAge = 19;

if (runnerAge >= 18 && earlyRegistration) {
    raceNumber += 1000;
}

if (runnerAge >= 18 && earlyRegistration) {
    console.log(`Runner ${raceNumber}, you will race at 9:30am.`);
}
else if (runnerAge >= 18 &&! earlyRegistration) {
    console.log(`Runner ${raceNumber}, you will race at 11:00am.`);
}
else if (runnerAge < 18) {
    console.log(`Runner ${raceNumber}, you will race at 12:30pm.`);
}
