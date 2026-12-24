    var typed= new Typed(".text", {
        strings:["Fronted Developer", "UI/UX Designer", "Web Developer"],
        typeSpeed: 100,
        backSpeed: 100,
        backDelay: 1000,
        loop: true
    });
    var tablinks = document.getElementsByClassName("tab-links");
    var tabcontents = document.getElementsByClassName("tab-contents");
    function opentab(tabname){
        for(tablink of tablinks){
            tablink.classList.remove("active-link");
        }
        for(tabcontent of tabcontents){
            tabcontent.classList.remove("active-tab");
        }
        event.currentTarget.classList.add("active-link");
        document.getElementById(tabname).classList.add("active-tab")
    }
    var sidemenu = document.getElementById("sidemenu");
    function openmenu(){
        sidemenu.style.left = "0";
    }
    function closemenu(){
        sidemenu.style.left = "-200px";
    }
    document.querySelectorAll("#sidemenu a").forEach(function (link) {
        link.addEventListener("click", function () {
            closemenu();
        });
    });
    