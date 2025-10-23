<script>
	const mainSkills = [
		{ name: 'HTML', color: 'hsl(19, 98%, 65%)' },
		{ name: 'CSS', color: 'hsl(211, 98%, 65%)' },
		{ name: 'JavaScript', color: 'hsl(53, 98%, 60%)' },
		{ name: 'TypeScript', color: 'hsl(210, 80%, 65%)' },
		{ name: 'Tailwind', color: 'hsl(190, 80%, 60%)' },
		{ name: 'Svelte', color: 'hsl(14, 100%, 60%)' },
		{ name: 'React', color: 'hsl(183, 98%, 63%)' },
		{ name: 'Next.js', color: 'hsl(0, 0%, 40%)' },
		{ name: 'PostgreSQL', color: 'hsl(217, 70%, 65%)' },
		{ name: 'Fastify', color: 'hsl(0, 0%, 50%)' },
		{ name: 'Node.js', color: 'hsl(130, 70%, 55%)' },
		{ name: 'Express', color: 'hsl(120, 70%, 70%)' }
	];

	const tools = ['Git', 'NEOVIM', 'Windows'];
</script>

<section id="skills" class="skills-section">
	<div class="container">
		<div class="header-container">
			<h2 class="main-heading">TechStack</h2>
		</div>

		<div class="skills-grid">
			{#each mainSkills as skill}
				<div class="skill-card-neo group" style="--skill-color: {skill.color};">
					<svg class="doodle-underline" viewBox="0 0 100 12" preserveAspectRatio="none">
						<path d="M2,6 C20,-2 80,-2 98,6" />
					</svg>
					<span class="skill-name">{skill.name}</span>
				</div>
			{/each}
		</div>

		<div class="tools-section-container">
			<h3 class="tools-heading">Tools</h3>
			<div class="tools-grid">
				{#each tools as tool}
					<div class="tool-tag">{tool}</div>
				{/each}
			</div>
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
		margin-left: auto;
		margin-right: auto;
		padding-left: 1.5rem;
		padding-right: 1.5rem;
	}

	.header-container {
		max-width: 48rem;
		margin-left: auto;
		margin-right: auto;
		text-align: center;
	}

	.main-heading {
		font-family: 'Nunito', sans-serif;
		font-weight: 900;
		font-size: 2.25rem;
		line-height: 2.5rem;
		color: #1e293b;
		letter-spacing: -0.025em;
	}

	.sub-heading {
		margin-top: 1.5rem;
		font-size: 1.125rem;
		line-height: 1.75rem;
		color: #475569;
	}

	.skills-grid {
		margin-top: 5rem;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	@media (min-width: 640px) {
		.skills-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
	@media (min-width: 768px) {
		.skills-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
	@media (min-width: 1024px) {
		.skills-grid {
			gap: 2rem;
		}
	}

	.skill-card-neo {
		position: relative;
		display: flex;
		aspect-ratio: 1 / 1;
		cursor: pointer;
		align-items: center;
		justify-content: center;
		border-radius: 1.5rem;
		background-color: #f5f3e6;
		padding: 1rem;
		text-align: center;
		transition: all 0.3s ease;
		box-shadow:
			8px 8px 16px #d1d9e6,
			-8px -8px 16px #f5f3e6;
	}

	.skill-card-neo:hover {
		box-shadow:
			inset 8px 8px 16px #d1d9e6,
			inset -8px -8px 16px #f5f3e6;
	}

	.skill-name {
		font-family: 'Nunito', sans-serif;
		font-size: 1.25rem;
		font-weight: 900;
		color: #334155;
		transition: color 0.3s ease;
	}

	.skill-card-neo:hover .skill-name {
		color: var(--skill-color);
	}

	.doodle-underline {
		position: absolute;
		bottom: 1rem;
		left: 50%;
		width: 80%;
		transform: translateX(-50%);
		stroke-width: 2;
		opacity: 0;
		transition: opacity 0.3s ease;
		stroke: var(--skill-color);
		fill: none;
		stroke-linecap: round;
		stroke-dasharray: 100;
		stroke-dashoffset: 100;
	}

	.skill-card-neo:hover .doodle-underline {
		opacity: 1;
		animation: draw-line 0.5s ease-out forwards;
	}

	@keyframes draw-line {
		to {
			stroke-dashoffset: 0;
		}
	}

	.tools-section-container {
		margin-top: 6rem;
		border-top: 1px solid #cbd5e1;
		padding-top: 4rem;
	}

	.tools-heading {
		text-align: center;
		font-family: 'Nunito', sans-serif;
		font-size: 1.875rem;
		font-weight: 700;
		color: #334155;
	}

	.tools-grid {
		margin-top: 2rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 1rem;
	}

	.tool-tag {
		border-radius: 9999px;
		border: 2px dashed #94a3b8;
		padding: 0.5rem 1.5rem;
		font-family: 'Nunito', sans-serif;
		font-weight: 700;
		color: #475569;
		transition: all 0.3s ease;
	}

	.tool-tag:hover {
		transform: scale(1.05);
		border-style: solid;
		border-color: #0ea5e9;
		background-color: #0ea5e9;
		color: white;
	}

	@media (min-width: 640px) {
		.main-heading {
			font-size: 3.75rem;
			line-height: 1;
		}
	}
</style>
