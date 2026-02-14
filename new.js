const outputElement=document.querySelector('#output');
const btnCopy=document.querySelector('#btnCopy');
const LangthElement=document.querySelector('#Langth');
const numberElement=document.querySelector('#number');
const CaptialElement=document.querySelector('#Captial');
const SmallElement=document.querySelector('#Small');
const SymblesElement=document.querySelector('#Symbles');
const frm=document.querySelector('#frm');

// copy button
btnCopy.addEventListener("click", async ()=>{
    const pass=outputElement.value;
    if(pass){
        await navigator.clipboard.writeText(pass);
        alert("Password Copied");
    } else {
        alert("No Password to Copy");
    }
});

// FIXED HERE
function GenarateRandomCher(min,max){
    const limit=max-min+1;
    return String.fromCharCode(Math.floor(Math.random()*limit)+min);
}

function CaptialValue(){
    return GenarateRandomCher(65,90);
}
function smallValue(){
    return GenarateRandomCher(97,122);
}
function numberValue(){
    return GenarateRandomCher(48,57);
}
function symbelValue(){
   const symbels="~!@#$%^&*()>.<";
   return symbels[Math.floor(Math.random()*symbels.length)];
}

const functionArray=[
    { element: CaptialElement, fun: CaptialValue },
    { element: SmallElement, fun: smallValue },
    { element: numberElement, fun: numberValue },
    { element: SymblesElement, fun: symbelValue }
];

frm.addEventListener('submit',(e)=>{ 
    e.preventDefault(); 
    const l=LangthElement.value; 
    let genratePassword="";
     const funArray=functionArray.filter(({element})=>element.checked); 
     for(i=0;i<l;i++){ 
        const index=Math.floor(Math.random()*funArray.length); 
        const latter=funArray[index].fun(); 
        genratePassword+=latter } 
        outputElement.value=genratePassword; 
});