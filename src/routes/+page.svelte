<!-- src/routes/+page.svelte -->
<script>
	import Header from '$lib/components/Header.svelte';
	import AboutMe from '$lib/components/AboutMe.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import TechStack from '$lib/components/TechStack.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';

	// Import other components like TechStack, Blog, Contact here
</script>

<main class="container mx-auto max-w-7xl p-4">
	<Header />

	<div class="my-20 flex justify-center">
		<AboutMe />
	</div>

	<Projects />

	<TechStack />
	<!-- <-- Add TechStack section -->

	<Contact />
	<!-- <-- Add Contact section -->
	<Footer />
	<!-- Place other sections like Tech Stack, Blog, and Contact here -->
</main>
