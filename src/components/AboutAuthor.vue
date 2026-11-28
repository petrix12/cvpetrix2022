<template>
	<div>
		<section id="team2">
			<div class="container text-center">
				<div class="section-header wow fadeInUp video-cv-block">
					<h3>{{ videoCv.seccionTitulo }}</h3>

					<div class="video-wrap">
						<iframe
							:src="embedSrc"
							:title="videoCv.titulo"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							allowfullscreen
							loading="lazy"
							referrerpolicy="strict-origin-when-cross-origin"
						/>
					</div>

					<!-- PDF sincronizado desde 00soportes/CV/Carta de presentación (fecha más reciente) vía npm run sync-cv / preserve / prebuild -->
					<a href="cppedrobazo.pdf" target="_blank" rel="noopener noreferrer" class="form-control boton_cp">
						Mi carta de presentación
					</a>
				</div>
			</div>
		</section>
	</div>
</template>

<script>
import { mapState } from 'vuex'

export default {
	name: 'AboutAuthor',
	computed: {
		...mapState(['videoCv']),
		embedSrc() {
			const id = this.videoCv && this.videoCv.youtubeId
			return id ? `https://www.youtube.com/embed/${id}` : ''
		}
	}
}
</script>

<style scoped>
.video-cv-block {
	width: 100%;
	max-width: 800px;
	min-width: 0;
	margin-left: auto;
	margin-right: auto;
	padding: 1.5rem 0 2rem;
	box-sizing: border-box;
}

.video-wrap {
	width: 100%;
	max-width: 720px;
	min-width: 0;
	margin: 1.25rem auto 0;
	aspect-ratio: 16 / 9;
	border-radius: 8px;
	overflow: hidden;
	background: #0f172a;
	box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18);
	box-sizing: border-box;
}

.video-wrap iframe {
	width: 100%;
	height: 100%;
	border: 0;
	display: block;
}

.boton_cp {
	display: inline-block;
	width: auto;
	max-width: 100%;
	margin: 1.5rem auto 0;
	padding: 0.65rem 1.25rem;
	color: #18d26e;
	background: #ffffff;
	border: 1px solid #18d26e;
	white-space: normal;
	box-sizing: border-box;
}

.boton_cp:hover {
	color: #ffffff;
	background: #18d26e;
}

/* Móviles reales: ~360–430 CSS px; 320 = iPhone SE (suelo práctico) */
@media (max-width: 575.98px) {
	.video-cv-block {
		padding: 1rem 0 1.5rem;
	}

	.video-wrap {
		box-shadow: 0 4px 12px rgba(15, 23, 42, 0.12);
	}

	.boton_cp {
		width: 100%;
		padding: 0.65rem 0.75rem;
	}
}
</style>
