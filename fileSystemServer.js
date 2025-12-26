const fs=require('fs');

//writeFileSync -> dont use the callback so i wont see console logs
fs.writeFile("notes.txt","This is the my first Node FS file",(err)=>{
    if(err){
        console.log("Error while writing file",err);
    }
    else{
        console.log("file written sucessfully");
    }
});


fs.appendFile("notes.txt", "\nThis line is added ffrom append function", () => {});

const data=fs.readFileSync("notes.txt","utf-8");
console.log(data);

fs.rename("notes.txt","newnotes.txt",()=>{});