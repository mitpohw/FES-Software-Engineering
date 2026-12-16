let user={
    username:"michael",
    email:"michael@gmail.com",
    subscriptionstatus: "VIP",
    discordid: "michael001",


}

console.log(user.username[0])
console.log(user.email[0])  
console.log(user.subscriptionstatus[0]) 
console.log(user.discordid[0])  

/**
task to do:
* Create a register function that takes in the following parameters:
* username
* email
* subscriptionstatus
* discordid
*
* inside the regesteration function:
* 1 create the user object
* 2 push this user object into the 'array'
  */
function register(username, email, subscriptionstatus, discordid) {
    let user = {
        username: username,
        email: email,
        subscriptionstatus: subscriptionstatus,
        discordid: discordid
    };

    users.push(user);
}

register(
    "michael",
    "michael@gmail.com",    
"VIP",
    "michael001"    

)

console.log(users);