<script>
	import Header from '$lib/components/Header.svelte';
	import AboutMe from '$lib/components/AboutMe.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import TechStack from '$lib/components/TechStack.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<main class="container mx-auto max-w-7xl p-4">
	<Header />

	<div class="my-20 flex justify-center">
		<AboutMe />
	</div>

	<Projects />

	<TechStack />

	<Contact />

	<Footer />
</main>
