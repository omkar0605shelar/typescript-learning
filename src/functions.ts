// function types

function abcd(name: string, cb: (value: number) => void){
  cb(23)
}

abcd("Omkar", (hey) =>{
  console.log(hey)
  console.log("Omkar")
})

function newFunc(a: string, cb: (value: number)=> number){
  cb(12);
}

newFunc("Omkar", (value: number)=>{
  console.log("result");
  return value;
})

// optional and default parameters

function abcd2(){

}