function adddetails(){
    cardetails={
        brand:cbrand.value,
        price:cprice.value,
        key:ckey.value
    }


 if(cardetails.key in localStorage){
    alert("details already exists")
    cbrand.value=""
    cprice.value=""
    ckey.value=""

 }else{
    localStorage.setItem(cardetails.key,JSON.stringify(cardetails))
    alert("Data added")
     cbrand.value=""
    cprice.value=""
    ckey.value=""

 }


}

function retrieve() {
    let key = ckey1.value;
    let cardetails = JSON.parse(localStorage.getItem(key));
    
    let result = document.getElementById("keyresult"); /

    if (cardetails) {
        result.innerHTML = `
            <p>Car brand: ${cardetails.brand}</p>
            <p>Car price: ${cardetails.price}</p>
            <p>Car key: ${cardetails.key}</p>
        `;
    } else {
        result.innerHTML = "<p>No record found for this key</p>";
    }
}

function deletetheitem(){

    let keydelete=document.getElementById("ckey2").value

    if(localStorage.getItem(keydelete)){
       localStorage.removeItem(keydelete)
       alert("Deleted");


    }
    else{
        alert("Not found");
    }
}


function clearalll(){


localStorage.clear();

}