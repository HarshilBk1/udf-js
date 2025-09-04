function msg(){
    return "Hello...!";
}
function areaCircle(radias) {
    let area =  Math.PI * radias * radias ;
    return area;
}

function areaTriangle(l , h){
    let area  = (l * h )/2;

    return area;
}

function areaRectangle(l , h){
    let area = l * h;

    return area;
}




//((b*b)(4*a*c))/(2*a)
function formula1(a,b,c){
    let sum1 =((b*b)*(4*a*c))/(2*a) ;
    return sum1;
}
function formula2(a ,b ){
    let sum2 = (a*a) + (2*a*b) + (b*b) ;
    return sum2;
}
function tem(c){
    let f = (c * 1.8)+32;
    return f;
}

function oddeven(number){
    
    if(number%2==0){
        document.write("The Number of  "+number+" is Even..!");
    }
    else{
        document.write("The Number of  "+number+" is Odd..!");
    }
}
function swap(a,b){
    document.write(" A =  "+a + "  , B =  "+ b );
    a = a + b;
    b = a - b;
    a = a - b;

    document.write("  After Swap of Two Numbers :- a =  " + a +"  b =  "+b);
}

let r = 2 , l = 2 , h = 2;
let a =1 , b =2 , c = 3,number = 2;

let resultCircle = areaCircle(r);
let resultTriangle = areaTriangle(l , h);
let resultRectangle  = areaRectangle(l , h);
let resultSum1 = formula1(a,b,c);
let resultSum2 = formula2(a ,b);
let resultTemp = tem(c);


document.write("Message : -   "+msg()+"<br/>");
document.write("Area of Circle :  -   "+resultCircle + "<br/>");
document.write("Area  of Triangle  : -  " + resultTriangle + "<br/>" );
document.write("Area  of Rectangle  : -  " + resultRectangle + "<br/>");
document.write("Sum of ((b*b)(4*a*c))/(2*a)  =  " +resultSum1 +"<br/>");
document.write("Sum of (a*a) + (2*a*b) + (b*b) =  "+resultSum2+"<br/>");
document.write("Sum of (c*1.8)+32  :-" +resultTemp+"<br/>");
oddeven(98);
document.write("<br/>");
swap(a,b);
// document.write("Number ="+resulteven+"<br/>");