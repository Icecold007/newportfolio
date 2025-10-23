<script lang="ts">
	import { supabase } from '$lib/supabase';

	let name = '';
	let email = '';
	let message = '';
	let status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
	let errorMessage = '';

	async function handleSubmit() {
		status = 'loading';

		if (!name || !email || !message) {
			status = 'error';
			errorMessage = 'Please fill in all fields.';
			return;
		}

		const { error } = await supabase.from('contact').insert([{ name, email, message }]);

		if (error) {
			status = 'error';
			errorMessage = error.message;
		} else {
			status = 'success';
			name = '';
			email = '';
			message = '';
		}
	}
</script>

<section id="contact" class="contact-section-scrapbook">
	<div class="container">
		<div class="note-paper">
			<div class="tape tape-1"></div>
			<div class="tape tape-2"></div>

			<div class="header-container">
				<h2 class="main-heading">Drop Me a Line</h2>
			</div>

			<form class="contact-form" on:submit|preventDefault={handleSubmit}>
				<div class="field">
					<label for="name">My name is...</label>
					<input type="text" id="name" class="input-field" bind:value={name} required />
				</div>

				<div class="field">
					<label for="email">You can reach me at...</label>
					<input type="email" id="email" class="input-field" bind:value={email} required />
				</div>

				<div class="field">
					<label for="message">I wanted to say that...</label>
					<textarea id="message" class="input-field" rows="5" bind:value={message} required />
				</div>

				<button type="submit" class="submit-button-sticker" disabled={status === 'loading'}>
					<span>
						{#if status === 'loading'}
							Sending...
						{:else if status === 'success'}
							Sent! ✅
						{:else}
							Send It!
						{/if}
					</span>
				</button>

				{#if status === 'error'}
					<p class="error-message">❌ {errorMessage}</p>
				{/if}
				{#if status === 'success'}
					<p class="success-message">✅ Message sent successfully!</p>
				{/if}
			</form>
		</div>
	</div>
</section>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Kalam:wght@400;700&family=Shadows+Into+Light+Two&display=swap');

	.contact-section-scrapbook {
		background-color: #f3e9d2;
		background-image: url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23c7bba4" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');
		padding: 3rem 0.5rem;
		overflow: hidden;
	}

	.container {
		max-width: 42rem;
		margin: 0 auto;
		padding: 0 0.5rem;
	}

	.note-paper {
		position: relative;
		background-color: #fff;
		padding: 1.5rem 1rem 1rem;
		border-radius: 4px;
		box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.15);
		transform: rotate(-1.5deg);
	}

	.header-container {
		text-align: center;
		margin-bottom: 3rem;
	}

	.main-heading {
		font-family: 'Kalam', cursive;
		font-weight: 700;
		font-size: 3rem;
		color: #334155;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.field {
		display: flex;
		flex-direction: column;
	}

	.field label {
		font-family: 'Shadows Into Light Two', cursive;
		font-size: 1.5rem;
		color: #475569;
		margin-bottom: 0.5rem;
	}

	.input-field {
		width: 100%;
		border: none;
		background-color: transparent;
		border-bottom: 2px dashed #94a3b8;
		padding: 0.5rem 0.25rem;
		font-family: 'Caveat', cursive;
		font-size: 1.5rem;
		color: #1e293b;
		transition: border-color 0.3s ease;
	}

	.submit-button-sticker {
		align-self: center;
		margin-top: 2rem;
		border: none;
		background-color: #facc15;
		color: #1e293b;
		padding: 1rem 2.5rem;
		font-family: 'Kalam', cursive;
		font-size: 1.5rem;
		font-weight: 700;
		cursor: pointer;
		border-radius: 50% 50% 50% 50% / 80% 80% 20% 20%;
		transition: all 0.3s ease;
		box-shadow: 3px 3px 10px rgba(0, 0, 0, 0.1);
	}

	.submit-button-sticker:hover {
		transform: scale(1.1) rotate(5deg);
		box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.2);
	}

	.error-message,
	.success-message {
		text-align: center;
		font-family: 'Kalam', cursive;
		margin-top: 1rem;
		font-size: 1.25rem;
	}

	.error-message {
		color: #dc2626;
	}

	.success-message {
		color: #16a34a;
	}

	.tape {
		position: absolute;
		width: 120px;
		height: 35px;
		background-color: #facc15;
		opacity: 0.6;
		border-left: 2px dashed rgba(0, 0, 0, 0.1);
		border-right: 2px dashed rgba(0, 0, 0, 0.1);
	}

	.tape-1 {
		top: -15px;
		left: 50%;
		transform: translateX(-50%) rotate(3deg);
	}

	.tape-2 {
		bottom: -20px;
		left: 20%;
		transform: rotate(-5deg);
	}
	@media (min-width: 640px) {
		.contact-section-scrapbook {
			padding: 6rem 1.5rem;
		}
		.container {
			padding: 0;
		}
		.note-paper {
			padding: 3rem 2.5rem 2.5rem;
		}
	}
</style>
