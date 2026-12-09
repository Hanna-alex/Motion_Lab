import {animations} from '../../data/animations'

export function createNavigation() {
	const navigation = document.createElement('nav')

	navigation.className = 'navigation'

	navigation.innerHTML = `
        <ul class="navigation__list">
            ${animations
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
