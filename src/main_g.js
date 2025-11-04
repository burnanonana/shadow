const text = document.getElementById("gamestart")
const chara = document.getElementById("image1")
const shadow = document.getElementById("image2")
const start = document.getElementById("screen")
const timer = document.getElementById("timer")
const screen = document.getElementById("screen")

let gameStarted = false
let time = 15, dragging = false
let countdown = null
let shadowTimeout = null

start.addEventListener("touchend", () => {
  if (gameStarted) return
  gameStarted = true

  text.style.opacity = 0
  chara.style.opacity = 1
  shadow.style.opacity = 1
  timer.style.opacity = 1

  countdown = setInterval(() => {
    time--
    timer.innerText = time
    if (time <= 0) location.href = "win.html"
  }, 1000)

  shadow.style.left = Math.random() * 400 + "px"
  shadow.style.top = Math.random() * 750 + "px"

  const startShadowTimer = () => {
    if (shadowTimeout) clearTimeout(shadowTimeout)
    shadowTimeout = setTimeout(() => location.href = "gameover.html", 1500)
  }
  startShadowTimer()

  chara.ontouchstart = () => dragging = true

  chara.ontouchmove = e => {
    if (!dragging) return
    const t = e.touches[0]
    const rect = screen.getBoundingClientRect()
    chara.style.left = t.clientX - rect.left - 25 + "px"
    chara.style.top = t.clientY - rect.top - 25 + "px"

    const dx = Math.abs(chara.offsetLeft - shadow.offsetLeft)
    const dy = Math.abs(chara.offsetTop - shadow.offsetTop)
    if (dx < 40 && dy < 40) {
      shadow.style.left = Math.random() * 200 + "px"
      shadow.style.top = Math.random() * 400 + "px"
      startShadowTimer()
    }

    e.preventDefault()
  }

  chara.ontouchend = () => dragging = false
})
