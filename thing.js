const thing = document.querySelector("h1")
let text = thing.textContent
let done = false
console.log(thing.textContent)
new MutationObserver(function(){
    console.log(thing.textContent)
    if (thing.textContent !== text && !done); {
        done = true
    thing.style.color = "red"
    setTimeout(500)
    alert("You think you can just change stuff and not get punished?")
    alert("Too bad!")
    alert("I will find you.")
    alert("This is your end.")
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }
}).observe(thing,(
{attributes: true,
 childList: true,
 characterData: true,
subtree: true
}
))
