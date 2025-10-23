<script>
	import Header from '$lib/components/Header.svelte';
	import AboutMe from '$lib/components/AboutMe.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import TechStack from '$lib/components/TechStack.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<main class="container mx-auto max-w-7xl px-2 sm:px-4 md:px-8">
	<Header />

	<div class="my-10 flex justify-center sm:my-16 md:my-20">
		<AboutMe />
	</div>

	<Projects />

	<TechStack />

	<Contact />

	<Footer />
</main>
