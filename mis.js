const form=document.getElementById("form");
const errur =document.getElementById("err");

const change1 =document.getElementById("chalenge1");
   change1.style.backgroundColor="red";

   change1.addEventListener("click",()=>{
        e.target.style.backgroundColor="blue";
   });



form.addEventListener("submit",(e)=>{
     e.preventDefault();
   const ad=document.getElementById("adm");
    const psd=document.getElementById("psd");
   
    if(ad.value.trim()!="admin") {
        
    errur.textContent="sdmin invalid";
  return;}
    if(psd.value.trim()!="password") {
        
    errur.textContent="password invalid";
     return;
}
const con=document.getElementById("connexin");
con.textContent="connection reussir";
})