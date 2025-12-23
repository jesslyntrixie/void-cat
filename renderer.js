// Enter the void button
document.getElementById('enterVoid').addEventListener('click', () => {
  window.location.href = 'void.html'
})

// Exit button
document.getElementById('exitApp').addEventListener('click', () => {
  window.close()
})

// Typewriter function (reusable)
function typewriter(element, text, onComplete, isTextPath = false) {
  let charIndex = 0
  
  const typeInterval = setInterval(() => {
    if (charIndex < text.length) {
      if (isTextPath) {
        element.textContent += text[charIndex]
      } else {
        element.textContent += text[charIndex]
      }
      charIndex++
    } else {
      clearInterval(typeInterval)
      
      // Wait, then delete
      setTimeout(() => {
        const deleteInterval = setInterval(() => {
          if (element.textContent.length > 0) {
            element.textContent = element.textContent.slice(0, -1)
          } else {
            clearInterval(deleteInterval)
            if (onComplete) onComplete()
          }
        }, 30)
      }, 1500)
    }
  }, 60)
}

// Meow sound
const meowSound = new Audio('assets/meow.mp3')

// Easter egg: Click cat to show love message (typewriter)
const voidCat = document.getElementById('voidCat')
const loveMessage = document.getElementById('loveMessage')
let catAnimating = false

voidCat.addEventListener('click', () => {
  if (catAnimating) return
  catAnimating = true
  loveMessage.classList.add('show')
  loveMessage.textContent = ''
  
  // Play meow sound
  meowSound.currentTime = 0
  meowSound.play()
  
  typewriter(loveMessage, 'meow! ♥', () => {
    loveMessage.classList.remove('show')
    catAnimating = false
  })
})

// Easter egg: Click moon for curved typewriter message
const moon = document.getElementById('moon')
const moonTextPath = document.querySelector('#moonMessage textPath')
const moonText = "i love you to the moon and back ♥"
let moonAnimating = false

moon.addEventListener('click', () => {
  if (moonAnimating) return
  moonAnimating = true
  moonTextPath.textContent = ''
  
  typewriter(moonTextPath, moonText, () => {
    moonAnimating = false
  }, true)
})



// Easter egg: Click top-right star for hint
const hintStar = document.querySelector('.star-2')
const hintMessage = document.getElementById('hintMessage')
let hintAnimating = false

hintStar.addEventListener('click', () => {
  if (hintAnimating) return
  hintAnimating = true
  hintMessage.classList.add('show')
  hintMessage.textContent = ''
  
  typewriter(hintMessage, 'psst... try typing your name :)', () => {
    hintMessage.classList.remove('show')
    hintAnimating = false
  })
})


// Easter egg: Type "brian" to reveal special message
let typedKeys = ''
const targetName = 'brian'
const specialMessage = `hi smart boy! you found the secret message! i made this for when you're stressed or having a rough day. take a break, stare at the void, and remember someone thinks you're the smartest, most capable person ever. (it's me.) OH ABOUT THE REWARD... it's a reminder that you're stuck with me forever HEHE. good luck getting rid of me now! xoxo, jesslyn ♥`

document.addEventListener('keydown', (e) => {
  // Only track letter keys
  if (e.key.length === 1 && e.key.match(/[a-z]/i)) {
    typedKeys += e.key.toLowerCase()
    
    // Keep only last 5 characters
    if (typedKeys.length > targetName.length) {
      typedKeys = typedKeys.slice(-targetName.length)
    }
    
    // Check if typed name matches
    if (typedKeys === targetName) {
      showSpecialMessage()
      typedKeys = '' // Reset
    }
  }
})

function showSpecialMessage() {
  const overlay = document.getElementById('messageOverlay')
  const messageText = document.getElementById('specialMessageText')
  
  overlay.classList.add('show')
  messageText.textContent = ''
  
  // Typewriter effect for the special message
  let i = 0
  const typeSpeed = 40
  
  function type() {
    if (i < specialMessage.length) {
      messageText.textContent += specialMessage[i]
      i++
      setTimeout(type, typeSpeed)
    }
  }
  
  type()
}

// Close special message overlay
document.getElementById('closeMessage').addEventListener('click', () => {
  document.getElementById('messageOverlay').classList.remove('show')
})
