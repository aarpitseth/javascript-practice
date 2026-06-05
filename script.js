function abcd(val){
    val();

}

abcd(function(){
    console.log("Hello World");
});