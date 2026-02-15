let checkName = (event)=>
{
    event.preventDefault(); //form ka default reload roka after click on continue
    console.log(event);
    let namebox = document.getElementById("name");
    let s1 = namebox.value;
    localStorage.setItem("naam" , s1);
    setTimeout(         // kitne time bad page change karna hai uskeliye use kiya 
                        // do argument magta hai ek toh kya karna hai aur dusra kitne time mai karna hai 
        ()=>           //  kya change karna hai use arrow function ke andar likhne ka 
        {
            window.location.href= "./quiz.html";
        } , 2000  );

}