const fs=require("fs");

//create a folder
fs.mkdir("src",()=>{});
//will create a file and write some content into it
fs.writeFile("src/page1.txt","okay i'm writing some content into the file",(err)=>{
    if(err){
        console.log("the while writing content by crating a file is",err);

    }
    else{
        console.log("the file creation is successfull!!");
    }
});
//rename a file
fs.rename("src/page1.txt","src/renamedPage1.txt",(err)=>{
    if(err){
        console.log("the while renaming a file is",err);

    }
    else{
        console.log("the file rename is successfull!!");
    }
})

//check if file exists
if(fs.existsSync("src/renamedPage1.txt")){
    console.log("yes the renamed file  existss inside src");
}
if(fs.existsSync("renamedPage1.txt")){
    console.log("yes its existss ");
}
if(fs.existsSync("src/page1.txt")){
    console.log("yes the original named  file  just existss src");
}
