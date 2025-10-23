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
	class={`relative block rounded-md p-4 shadow-md ${rotationClass} transition-transform hover:scale-105`}
>
	<img src={imgSrc} alt={title} class="w-full rounded-md object-cover" />
	<h3 class="mt-2 text-center text-xl font-semibold text-gray-800">{title}</h3>
</a>
