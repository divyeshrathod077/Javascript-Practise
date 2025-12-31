const user={
    username:"hitesh",
    loginCount:8,
    signedIn:true,
    getUserDetails:function(){
        console.log("Got user details from database");
    }
}
console.log(user.username);
console.log(user.getUserDetails());
console.log(`Username :${this.username}`);
console.log(this);