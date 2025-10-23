<script>
	import { onMount } from 'svelte';
</script>

<div class="bg"></div>
<section
	id="about"
	class="relative mx-auto w-full max-w-md -rotate-2 transform rounded-md bg-[#fffef7] p-4 shadow-lg sm:max-w-lg sm:p-8"
>
	<div class="absolute -top-5 left-1/2 -translate-x-1/2 -rotate-12 transform text-5xl">📎</div>

	<h2 class="mb-4 text-center text-4xl font-bold text-gray-800">About Me</h2>
	<p class="text-xl leading-relaxed text-gray-700">
		I’m Anurag Saud, a full-stack developer based in India, currently pursuing my passion for coding
		and building clean, optimized, and scalable web applications. With hands-on experience in modern
		frameworks. I enjoy turning ideas into functional, user- centric digital experiences. My
		strengths lie in crafting responsive frontends, integrating seamless backends, and writing
		maintainable code. I thrive in collaborative environments, continuously learning new
		technologies, and shipping products that solve real-world problems.
	</p>
</section>

<style>
	.bg {
		background-image: url('$lib/assets/bg1.png');
		background-size: cover;
		background-repeat: no-repeat;
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
	}
</style>
