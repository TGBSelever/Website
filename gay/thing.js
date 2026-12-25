const thing = document.querySelector("h1")
new MutationObserver(function(){
    thing.style.color = "red"
    setTimeout(function(){alert("You think you can just change stuff and not get punished?")
    alert("Too bad!")
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    alert("I will find you.")
    alert("This is your end.")}
    ,500)
}).observe(thing,(
{attributes: true,
 childList: true,
 characterData: true,
subtree: true
}
))
