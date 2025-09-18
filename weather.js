document.getElementById("submitBtn").addEventListener('click',function(){
    let lon = document.getElementById("lon").value
    let lan = document.getElementById("lan").value

    fetch(`http://www.7timer.info/bin/api.pl?lon=${lon}&lat=${lan}&product=astro&output=json`)
    .then ((response) => response.json())
    .then ((data) => {
        console.log(data)
        let cloudcover = data.dataseries[0].cloudcover
        console.log(`Cloud Cover = ${cloudcover}`)

        switch (cloudcover){
            case 1:
            case 2:
                console.log("Clear")
                break
            case 3:
            case 4:
            case 5:
                console.log("Partially Cloudy")
                break
            case 6:
            case 7:
                console.log("Cloudy") 
                break
            case 8:
            case 9:
                console.log("Very Cloudy")
                break
            default:
                console.log("Invalid")   
            }
    })
})