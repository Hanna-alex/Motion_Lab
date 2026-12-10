import {animations} from '../../data/animations'

export function createNavigation() {
	const navigation = document.createElement('nav')
	navigation.className = 'navigation'
	navigation.setAttribute('aria-label', 'Animation experiments')

	const availableAnimations = animations.filter(
		({module}) => typeof module?.mount === 'function',
	)

	navigation.innerHTML = `
        <ul class="navigation__list">
            ${availableAnimations
				.map(
					({id, name}) => `
            <li class="navigation__item">
                <button class="navigation__button" data-animation="${id}">${name}</button>
            </li>`,
				)
				.join('')}
           
        </ul>
    
    `

	return navigation
}
