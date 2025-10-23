<script>
	import profileImage from '$lib/assets/moi.jpg';
</script>

<div>
	<header class="flex flex-col items-center justify-between gap-6 p-4 sm:gap-8 sm:p-8 md:flex-row">
		<div class="flex items-center gap-4 sm:gap-6">
			<div class="-rotate-6 transform rounded-sm bg-white p-2 shadow-lg sm:p-3 sm:pb-8">
				<img src={profileImage} alt="Your Name" class="h-20 w-20 object-cover sm:h-24 sm:w-24" />
			</div>
			<h1 class="text-4xl text-gray-800 underline sm:text-6xl">Anurag Saud</h1>
		</div>

		<div
			class="relative mt-4 rotate-3 transform rounded-sm bg-[#c7b299] p-3 shadow-md sm:p-4 md:mt-0"
		>
			<div
				class="bg-opacity-50 absolute -top-2 -left-4 h-6 w-12 -rotate-12 transform bg-yellow-200"
			></div>
			<div
				class="bg-opacity-50 absolute -right-4 -bottom-2 h-6 w-12 rotate-12 transform bg-yellow-200"
			></div>

			<nav class="relative flex flex-wrap gap-4 text-lg text-white sm:gap-6 sm:text-xl">
				<a href="#about" class="hover:underline">About</a>
				<a href="#projects" class="hover:underline">Projects</a>
				<a href="#skills" class="hover:underline">My Tools</a>
				<a href="#contact" class="hover:underline">Contact</a>
				<a href="https://blog.anuragsaud.com/" class="hover:underline" target="_blank">Blogs</a>
			</nav>
		</div>
	</header>
</div>
