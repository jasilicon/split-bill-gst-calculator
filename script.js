const billInput = document.getElementById("bill");
const gstInput = document.getElementById("gst");
const countInput = document.getElementById("people");
const gstBtn = document.querySelectorAll(".gst-btn");
const resetBtn = document.getElementById("reset-btn");

function highlightButton(){
    gstBtn.forEach((btn)=>{
            const isMatch = String(btn.dataset.gst) === gstInput.value;
            btn.classList.toggle("active",isMatch);
console.log(btn.dataset.gst, typeof btn.dataset.gst);
console.log("IP: "+gstInput.value, typeof gstInput.value);
console.log(isMatch);
    })
  
}

function handleUpdate(){
    const bill = Number(billInput.value) || 0;
    const gst = Number(gstInput.value) || 0;
    const count = Number(countInput.value) || 0;
    highlightButton();
    console.log("Bill: "+bill+" GST: "+gst+" Count:"+count);
}

gstBtn.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        gstInput.value = btn.dataset.gst;   
        handleUpdate();
    })
});


billInput.addEventListener("input",handleUpdate);
gstInput.addEventListener("input",handleUpdate);
countInput.addEventListener("input",handleUpdate);


resetBtn.addEventListener("click",()=>{

billInput.value = "";
gstInput.value = "5";
countInput.value = "1";
handleUpdate();

})

handleUpdate();


