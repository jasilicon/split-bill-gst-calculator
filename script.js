const billInput = document.getElementById("bill");
const gstInput = document.getElementById("gst");
const countInput = document.getElementById("people");
const gstBtn = document.querySelectorAll(".gst-btn");
const resetBtn = document.getElementById("reset-btn");

const billAmountTC = document.getElementById("bill-amount");
const gstAmountTC = document.getElementById("gst-amount");
const perAmountTC = document.getElementById("per-person");

const inrFormatter = new Intl.NumberFormat("en-IN",{
    style:"currency",
    currency:"INR",
})

const STORAGE_KEY ="gstSplitState";


function highlightButton(){
    gstBtn.forEach((btn)=>{
        const isMatch = String(btn.dataset.gst) === gstInput.value;
        btn.classList.toggle("active",isMatch);
        console.log(btn.dataset.gst, typeof btn.dataset.gst);
        console.log("IP: "+gstInput.value, typeof gstInput.value);
        console.log(isMatch);
    })
  
}

function saveState(){
    const state={
        bill:billInput.value,
        gst:gstInput.value,
        count:countInput.value
    };
    localStorage.setItem(STORAGE_KEY,JSON.stringify(state));

}

function loadState(){
    const saved = localStorage.getItem(STORAGE_KEY);
    if(!saved) return;
    try{
        const state = JSON.parse(saved);
        billInput.value = state.bill ?? "";
        gstInput.value = state.gst ?? "5";
        countInput.value = state.count ?? "1";
    }catch{
        localStorage.removeItem(STORAGE_KEY);
    }

}


function handleUpdate(){
    const bill = Math.max(0, (Number(billInput.value) || 0));
    const gst = Math.max(0, (Number(gstInput.value) || 0));
    const count = Math.max(1, (Number(countInput.value) || 1));
    highlightButton();
    console.log("Bill: "+bill+" GST: "+gst+" Count:"+count);

    const gstAmount = bill * gst / 100;
    const billAmount = bill + gstAmount;
    const perAmount = billAmount / count;

    billAmountTC.textContent = inrFormatter.format(billAmount);
    gstAmountTC.textContent = inrFormatter.format(gstAmount);
    perAmountTC.textContent = inrFormatter.format(perAmount);
}



gstBtn.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        gstInput.value = btn.dataset.gst;   
        handleUserChange();
    })
});

function handleUserChange(){
    handleUpdate();
    saveState()
}

billInput.addEventListener("input",handleUserChange);
gstInput.addEventListener("input",handleUserChange);
countInput.addEventListener("input",handleUserChange);


resetBtn.addEventListener("click",()=>{

    billInput.value = "";
    gstInput.value = "5";
    countInput.value = "1";
    handleUserChange();
    localStorage.removeItem(STORAGE_KEY);

})
loadState();
handleUpdate();


