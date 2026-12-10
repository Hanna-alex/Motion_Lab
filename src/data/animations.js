import * as gradientText from '../animations/gradient-text'
import * as svgAnimation from '../animations/svg-animation'
import * as cube3d from '../animations/3d-cube'
import * as dragDrop from '../animations/drag-drop'

export const animations = [
	{
		id: 'gradient-text',
		name: 'Gradient Text',
		module: gradientText,
		title: 'Animated Color Flow',
		description: `Анимированный текст с многоцветным градиентом, который плавно переливается, создавая эффект непрерывного движения цвета. 
            Переходы оттенков формируют динамичный визуальный акцент и придают обычному тексту выразительность.`,
		technologies: ['CSS Linear Gradient', 'background-clip', 'CSS Keyframes'],
	},
	{
		id: 'svg-animation',
		name: 'SVG Animation',
		module: svgAnimation,
		title: 'SVG Animation',
		description: `Анимированный текст с многоцветным градиентом, который плавно переливается, создавая эффект непрерывного движения цвета. 
            Переходы оттенков формируют динамичный визуальный акцент и придают обычному тексту выразительность.`,
		technologies: ['CSS Linear Gradient', 'background-clip', 'CSS Keyframes'],
	},
	{
		id: '3d-cube',
		name: '3D cube',
		module: cube3d,
		title: '3D cube',
		description: `Анимированный текст с многоцветным градиентом, который плавно переливается, создавая эффект непрерывного движения цвета. 
            Переходы оттенков формируют динамичный визуальный акцент и придают обычному тексту выразительность.`,
		technologies: ['CSS Linear Gradient', 'background-clip', 'CSS Keyframes'],
	},
	{
		id: 'drag-drop',
		name: 'Drag & Drop',
		module: dragDrop,
		title: 'Drag & Drop',
		description: `Анимированный текст с многоцветным градиентом, который плавно переливается, создавая эффект непрерывного движения цвета. 
            Переходы оттенков формируют динамичный визуальный акцент и придают обычному тексту выразительность.`,
		technologies: ['CSS Linear Gradient', 'background-clip', 'CSS Keyframes'],
	},
]
