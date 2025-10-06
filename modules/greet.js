function greeting(name){
    console.log(`Hello my dear ${name}`);
}

function kissing (name){
    console.log(`Can i kiss you my dear ${name}`);
}

// module.exports = {
//     kissing,
//     greeting
// }

module.exports.greeting = greeting
module.exports.kissing = kissing

