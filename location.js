navigator.geolocation.getCurrentPosition(function(position){
    let lat=position.coords.latitude;
    let logt=position.coords.longitude

    console.log(lat)
    console.log(logt)

    let latituded=document.getElementById("latitude").innerHTML="latitude"+lat
    let longituded=document.getElementById("longitude").innerHTML="longitude"+logt

})