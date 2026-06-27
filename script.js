function createProfile(){
    let name = document.getElementById("name").value;

    document.getElementById("displayName").innerText=name;

    let language = document.getElementById("language").value;

    document.getElementById("displayLanguage").innerText="your favorite Language is "+ language;

    let bio = document.getElementById("Bio").value;

    document.getElementById("displayBio").innerText=bio;


}