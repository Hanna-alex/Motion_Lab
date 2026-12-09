import './style.scss'

export function mount(container) {
	const title = document.createElement('h2')

	title.className = 'gradient-title'
	title.textContent = 'Гордость и предубеждение'

	container.replaceChildren(title)

	return () => title.remove()
}
