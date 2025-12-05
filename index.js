let path=require("path")
let fs = require("fs")
let mypath= "D:\\backend\\assignments\\assignment 2\\index.js"
let EventEmitter = require('events')
let event = new EventEmitter()
let os = require('os');


//task1
function pathfile(){
    console.log(__filename)
}
pathfile()


//task2
function name(){
    let filename = path.basename(mypath);
    console.log(filename)
}
name()


//task3
function fullpath(){
    formpath= path.format({
  dir: 'assignment 2',
  ext: '.js',
  name: 'index'
})
console.log(formpath)
}
fullpath()


//task4
function extfile(){
    ext=path.extname(mypath)
    console.log(ext)
}
extfile()


//tak5
function parsepath(){
   formpath= path.parse(mypath)
   console.log(formpath)
}
parsepath()


//task6
function checkabs(){
    abs=path.isAbsolute(mypath)
    console.log(abs)
}
checkabs()


//task7
function joinpath(){
   jpath = path.join("assignmets", "assignment 2", 'index.js');
   console.log(jpath)
}
joinpath()


//task8
function relpath(){
    relativepath= path.resolve("index.js")
    console.log(relativepath)
}
relpath()

//task9
function joinpaths(){
   jpath = path.join("/assignments", "assignmet2/index.js");
   console.log(jpath)
}
joinpaths()


//task10
function deleteFile() {
  let filepath="D:\\backend\\assignments\\assignment 2\\try.text"
  fs.unlink(filepath, (err) => {
    if (err) {
      console.log("Error deleting file");
    } else {;
      console.log(`The is deleted.`);
    }
  });
}
deleteFile()


//task11
function newfolder(){
   try {
    fs.mkdirSync("myFolder");
    console.log("Success");
  } catch (err) {
    console.log("Error");
  }}
newfolder()
 

//task12
event.on("start", (msg) => {
  console.log(msg);
});
event.emit("start","Welcome event triggered!")


//task13
event.on("login", (username) => {
  console.log(`User logged in: ${username}`);
})
event.emit("login", "Rahma")


//task14
function readfile() {
  data = fs.readFileSync("./note.text", "utf8");
  console.log("the file content =>", data);
}
readfile()


//task15
function write() {
  fs.writeFile("./async.txt","Async save", (err) => {
    if (err) {
      console.log("Error writing file")
    } else {
      console.log("File saved!")
    }
  });
}
write()


//task16
function checkpath() {
  chpath= fs.existsSync("./async.txt")
  console.log(chpath)
}
checkpath()


//task17
function inf() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}
console.log(inf());




//bouns
function findKthPositive(arr, k) {
  let missingCount = 0;
  let num = 1;
  while (true) {
    if (!arr.includes(num)) {
      missingCount++;
      if (missingCount == k) {
        return num;
      }
    }
    num++;
  }
}
console.log(findKthPositive([2,3,4,7,11], 5))
