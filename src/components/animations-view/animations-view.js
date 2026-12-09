export function createAnimationView() {
	const section = document.createElement('section')
	section.className = 'animation-view'
	section.id = 'animation-view'

	const welcome = document.createElement('div')
	welcome.className = 'animation-view__welcome'
	welcome.innerHTML = `
         <h2 class="animation-view__title">Motion Lab</h2>
        <p class="animation-view__description">Experiments in motion and interaction.</p>   
    `

	const info = document.createElement('div')
	info.className = 'animation-view__info animation-info'

	const content = document.createElement('div')
	content.className = 'animation-view__content'
	content.id = 'animation-content'
	content.innerHTML = `
        <p>Select an experiment from the navigation</p>
    `

	section.append(welcome, info, content)

	function renderInfo(animation) {
		info.replaceChildren()

		const title = document.createElement('h2')
		title.className = 'animation-info__title'
		title.textContent = animation.name

		const subtitle = document.createElement('h3')
		subtitle.className = 'animation-info__subtitle'
		subtitle.textContent = animation.title

		const description = document.createElement('p')
		description.className = 'animation-info__description'
		description.textContent = animation.description

		const technologies = document.createElement('ul')
		technologies.className = 'animation-info__technologies'

		animation.technologies?.forEach((technology) => {
			const item = document.createElement('li')
			item.className = 'animation-info__technology'
			item.textContent = technology

			technologies.append(item)
		})

		info.append(title, subtitle, description, technologies)

		info.classList.remove('is-visible')
		void info.offsetWidth
		info.classList.add('is-visible')
	}

	function showWelcome() {
		welcome.hidden = false
		info.replaceChildren()
		info.classList.remove('is-visible')

		content.innerHTML = `
		    <p>Select an experiment from the navigation</p>
		`
	}

	function showAnimation(animation) {
		welcome.hidden = true
		renderInfo(animation)
	}

	return {element: section, welcome, info, content, showWelcome, showAnimation}
}
