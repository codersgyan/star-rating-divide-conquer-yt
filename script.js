const TOTAL_STARS = 5
const startContainer = document.getElementById(
  'start-container'
)
const ratingValue = document.getElementById('rating-value')

let rating = 0

function renderStars(totalStars) {
  startContainer.innerHTML = ''

  for (let i = 0; i < totalStars; i++) {
    const star = document.createElement('span')

    star.classList.add('star')
    star.innerText = '★'

    // hover effect
    star.addEventListener('mouseover', () => {
      highlightStar(i + 1)
    })

    star.addEventListener('mouseout', () => {
      highlightStar(rating)
    })

    // select star
    star.addEventListener('click', () => {
      rating = i + 1
      ratingValue.innerText = rating
      highlightStar(rating)

      // todo: call backend api and submit
    })

    startContainer.appendChild(star)
  }
}

function highlightStar(rating) {
  const stars = document.querySelectorAll('.star')

  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.add('filled')
    } else {
      star.classList.remove('filled')
    }
  })
}

renderStars(TOTAL_STARS)
