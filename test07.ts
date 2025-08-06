//Function : Optional Parameter คือ Parameter ที่รับค่า argument หรือไม่ก็ได้

function func01(n1: number, n2: number, n3?: number) {
    if (typeof n3!= 'undefined') {
        console.log(n1 + n2 +n3)
    }else {

        console.log(n1 + n2)
    }
}

func01(10, 20, 30) 
func01(10, 20)

//Function : Default Parameter คือ Parameter ที่มีค่าเริ่มต้น
function func02(n1: number, n2: number, n3: number = 100) {
    console.log(n1 + n2 + n3)
}
func02(10, 20, 30)
func02(10, 20) // n3 จะมีค่าเป็น 100
