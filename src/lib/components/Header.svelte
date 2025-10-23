<script>
	import profileImage from '$lib/assets/moi.jpg';
</script>

<div>
	<header class="flex flex-col items-center justify-between gap-8 p-8 md:flex-row">
		<div class="flex items-center gap-6">
			<div class="-rotate-6 transform rounded-sm bg-white p-3 pb-8 shadow-lg">
				<img src={profileImage} alt="Your Name" class="h-24 w-24 object-cover" />
			</div>
			<h1 class="text-6xl text-gray-800 underline">Anurag Saud</h1>
		</div>

		<div class="relative rotate-3 transform rounded-sm bg-[#c7b299] p-4 shadow-md">
			<div
				class="bg-opacity-50 absolute -top-2 -left-4 h-6 w-12 -rotate-12 transform bg-yellow-200"
			></div>
			<div
				class="bg-opacity-50 absolute -right-4 -bottom-2 h-6 w-12 rotate-12 transform bg-yellow-200"
			></div>

			<nav class="relative flex gap-6 text-xl text-white">
				<a href="#about" class="hover:underline">About</a>
				<a href="#projects" class="hover:underline">Projects</a>
				<a href="#skills" class="hover:underline">My Tools</a>
				<a href="#contact" class="hover:underline">Contact</a>
				<a href="https://blog.anuragsaud.com/" class="hover:underline" target="_blank">Blogs</a>
			</nav>
		</div>
	</header>
</div>
