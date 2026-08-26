$(document).ready(function () {
    // write your code here
$.getJSON("data.json", function(data) {
    console.log(data); 
    for ( let i=0; i < data.length; i++) { 
        let spot = data[i];
        let newRow = `
        <tr> 
            <td>${spot.name}</td>
            <td>${spot.description}</td>
            <td><a href="https://www.google.com/maps?q=${spot.location[0]},${spot.location[1]}">View on Google Maps</a></td>
        </tr>
        `; 
        $("#spots-body").append(newRow);
    }
});  
    });
