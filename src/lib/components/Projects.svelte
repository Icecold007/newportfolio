<!-- src/lib/components/Projects.svelte -->
<script lang="ts">
	import ProductCard from './ProductCard.svelte';
	import projectImage1 from '$lib/assets/project1.png';
	import projectImage2 from '$lib/assets/project2.png';
	import projectImage3 from '$lib/assets/project3.png';
	import projectImage4 from '$lib/assets/project4.png';
	import projectImage5 from '$lib/assets/project5.png';

	type Project = {
		title: string;
		imgSrc: string;
		rotation: string;
		link: string;
	};

	const projects: Project[] = [
		{
			title: 'TreasureHunt',
			imgSrc: projectImage1,
			rotation: '-rotate-3',
			link: 'https://personal-treasure-hunt.vercel.app'
		},
		{
			title: 'ToDoList',
			imgSrc: projectImage2,
			rotation: 'rotate-2',
			link: 'https://react-todo-lime-ten.vercel.app'
		},
		{
			title: 'Blogs',
			imgSrc: projectImage3,
			rotation: '-rotate-2',
			link: 'https://blog.anuragsaud.com'
		},
		{
			title: 'Electrophoenix',
			imgSrc: projectImage4,
			rotation: 'rotate-3',
			link: 'https://electrophoenix.vercel.app'
		},
		{
			title: 'Cipher',
			imgSrc: projectImage5,
			rotation: 'rotate-2',
			link: 'https://www.nehucipherclub.tech'
		}
	];
</script>

<section id="projects" class="py-16">
	<h2 class="mb-12 text-center text-5xl font-bold text-gray-800">Projects</h2>
	<div class="grid grid-cols-1 place-items-center gap-12 p-4 md:grid-cols-2 lg:grid-cols-3">
		{#each projects as project}
			<ProductCard
				title={project.title}
				imgSrc={project.imgSrc}
				rotationClass={project.rotation}
				link={project.link}
			/>
		{/each}
	</div>
</section>
