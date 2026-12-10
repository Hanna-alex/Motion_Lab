import {createNavigation} from './components/navigation/navigation'
import {createAnimationView} from './components/animations-view/animations-view'
import logoMin from './assets/logo_min.png'
import {animations} from './data/animations'
import './styles/main.scss'

const app = document.querySelector('#app')

const header = document.createElement('header')
header.className = 'header'
header.innerHTML = `
  <a  class="header__brand">
  <img src="${logoMin}" alt="AH" class="header__logo" />
  
    <span class="header__name">Motion Lab</span>
  </a>

  <span class="header__author">Alex Hanna</span>
`

const logo = header.querySelector('.header__brand')
logo.href = import.meta.env.BASE_URL

const navigation = createNavigation()

const aside = document.createElement('aside')
aside.className = 'sidebar'

const navigationTitle = document.createElement('h3')
navigationTitle.className = 'sidebar__title'
navigationTitle.textContent = 'Experiments'

aside.append(navigationTitle, navigation)

const animationView = createAnimationView()
const animationContent = animationView.content

let cleanupActiveAnimation = null

navigation.addEventListener('click', (event) => {
	const button = event.target.closest('[data-animation]')

	if (!button) return

	const animationId = button.dataset.animation

	const selectedAnimation = animations.find((animation) => animation.id === animationId)

	if (!selectedAnimation) return

	navigation.querySelectorAll('[data-animation]').forEach((item) => {
		item.classList.toggle('is-active', item === button)
	})

	if (cleanupActiveAnimation) {
		cleanupActiveAnimation()
		cleanupActiveAnimation = null
	}

	animationView.showAnimation(selectedAnimation)

	cleanupActiveAnimation = selectedAnimation?.module.mount(animationContent)
})

logo.addEventListener('click', (event) => {
	event.preventDefault()

	if (cleanupActiveAnimation) {
		cleanupActiveAnimation()
		cleanupActiveAnimation = null
	}

	navigation.querySelectorAll('[data-animation]').forEach((item) => {
		item.classList.remove('is-active')
	})

	animationContent.replaceChildren()

	animationView.showWelcome()
})

const layout = document.createElement('main')
layout.className = 'layout'

layout.append(aside, animationView.element)

app.append(header, layout)
