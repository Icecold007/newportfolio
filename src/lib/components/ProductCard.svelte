<script>
	export let title;
	export let imgSrc;
	export let rotationClass;
	export let link;
</script>

<a
	href={link}
	target="_blank"
	rel="noopener noreferrer"
	class={`relative block rounded-md p-2 shadow-md sm:p-4 ${rotationClass} w-64 transition-transform hover:scale-105 sm:w-72`}
>
	<img src={imgSrc} alt={title} class="h-40 w-full rounded-md object-cover sm:h-48" />
	<h3 class="mt-2 text-center text-lg font-semibold text-gray-800 sm:text-xl">{title}</h3>
</a>
