<script>
	import html from '$lib/assets/html.svg';
	import css from '$lib/assets/css.svg';
	import javascript from '$lib/assets/js.svg';
	import typescript from '$lib/assets/ts.svg';
	import tailwind from '$lib/assets/tailwind.svg';
	import svelte from '$lib/assets/sv.svg';
	import react from '$lib/assets/react.svg';
	import nextjs from '$lib/assets/next.svg';
	import postgresql from '$lib/assets/postgresql.svg';
	import fastify from '$lib/assets/fastify.svg';
	import nodejs from '$lib/assets/node.svg';
	import github from '$lib/assets/git.svg';
	import neovim from '$lib/assets/neovim.svg';
	import express from '$lib/assets/express.svg';

	const mainSkills = [
		{ name: 'HTML', svg: html, gridCol: '5', gridRow: '3 / span 2' },
		{ name: 'CSS', svg: css, gridCol: '2', gridRow: '2 / span 2' },
		{ name: 'JavaScript', svg: javascript, gridCol: '3', gridRow: '1 / span 2' },
		{ name: 'Tailwind', svg: tailwind, gridCol: '4', gridRow: '2 / span 2' },

		{ name: 'React', svg: react, gridCol: '1', gridRow: '3 / span 2' },
		{ name: 'PostgreSQL', svg: postgresql, gridCol: '2', gridRow: '4 / span 2' },
		{ name: 'TypeScript', svg: typescript, gridCol: '3', gridRow: '3 / span 2' },
		{ name: 'Node.js', svg: nodejs, gridCol: '4', gridRow: '4 / span 2' },

		{ name: 'Next.js', svg: nextjs, gridCol: '1', gridRow: '5 / span 2' },
		{ name: 'NEOVIM', svg: neovim, gridCol: '2', gridRow: '6 / span 2' },
		{ name: 'Fastify', svg: fastify, gridCol: '3', gridRow: '5 / span 2' },
		{ name: 'Svelte', svg: svelte, gridCol: '4', gridRow: '6 / span 2' },

		{ name: 'Git', svg: github, gridCol: '3', gridRow: '7 / span 2' },
		{ name: 'Express', svg: express, gridCol: '5', gridRow: '5 / span 2' }
	];
</script>

<section id="skills" class="skills-section">
	<div class="container">
		<div class="header-container">
			<h2 class="main-heading">TechStack</h2>
		</div>

		<div class="skills-grid">
			{#each mainSkills as skill}
				<div
					class="skill-card-neo"
					style="grid-column: {skill.gridCol}; grid-row: {skill.gridRow};"
				>
					<img class="skill-icon" src={skill.svg} alt="{skill.name} Icon" />
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;900&display=swap');

	:global(body) {
		font-family: 'Nunito', sans-serif;
	}

	.skills-section {
		padding-top: 6rem;
		padding-bottom: 6rem;
		overflow: hidden;
	}

	.container {
		max-width: 80rem;
		margin: auto;
		padding: 0 1.5rem;
	}

	.header-container {
		max-width: 48rem;
		margin: auto;
		text-align: center;
		margin-bottom: 2rem;
	}

	.main-heading {
		font-family: 'Nunito', sans-serif;
		font-weight: 900;
		font-size: 2.25rem;
		line-height: 2.5rem;
		color: #1e293b;
		letter-spacing: -0.025em;
	}

	.skills-grid {
		margin-top: 3rem;
		display: grid;
		grid-template-columns: repeat(2, 120px);
		grid-auto-rows: 70px;
		justify-content: center;
		justify-items: center;
		gap: 18px 10px;
		max-width: 100%;
		margin-left: auto;
		margin-right: auto;
	}

	.skill-card-neo {
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #f8f6f0;

		width: 110px;
		height: 130px;

		clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);

		transition: all 0.3s ease-in-out;
	}

	.skill-card-neo:hover {
		transform: scale(1.08) translateY(-5px);
		cursor: pointer;
		filter: drop-shadow(0px 10px 15px rgba(0, 0, 0, 0.1));
	}

	.skill-icon {
		width: 50%;
		height: 50%;
		object-fit: contain;
	}

	@media (min-width: 500px) {
		.skills-grid {
			grid-template-columns: repeat(3, 120px);
			grid-auto-rows: 70px;
			gap: 20px 12px;
		}
	}

	@media (min-width: 768px) {
		.main-heading {
			font-size: 3.75rem;
			line-height: 1;
		}

		.skills-grid {
			grid-template-columns: repeat(4, 140px);
			grid-auto-rows: 81px;
			gap: 24px 15px;
		}

		.skill-card-neo {
			width: 140px;
			height: 162px;
		}
	}

	@media (min-width: 1024px) {
		.skills-grid {
			grid-template-columns: repeat(5, 160px);
			grid-auto-rows: 92px;
			gap: 32px 20px;
			max-width: 800px;
		}

		.skill-card-neo {
			width: 160px;
			height: 185px;
		}
	}
</style>
