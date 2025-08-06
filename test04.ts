//function มี 4 ประเภท 
//1. no parameter no return

function funcA(){
    console.log('Hello');
}

//2. have parameter with return
function funcB(param1: number , param2: string){
    console.log(param1)
    console.log(param2)
}

funcA()
funcA()
funcB(100, 'wow wow wow')//arguments
funcA()
//funcB(100, 200) //Error
