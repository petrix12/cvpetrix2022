<template>
	<div>
		<section id="clients" class="wow fadeInUp">
			<div class="container">
				<header class="section-header">
					<h3>Experiencia profesional</h3>
				</header>
				<div class="owl-carousel clients-carousel">
					<img class="p-2" v-for="ente in clients.entes" :key="ente.id" :src="`img/clients/${ente.nombre}.png`" :alt="ente.nombre">
				</div>
			</div>
		</section>

		<section id="experiencia" data-expand-anchor>
			<div class="container">
				<div ref="previewGrid" class="row about-cols">
					<div
						v-for="(experiencia, item) in clients.experiencias"
						:key="item"
						class="col-md-4 col-lg-3 wow fadeInUp"
						:class="{ 'preview-hidden': isPreviewHidden(item) }"
						:data-wow-delay="estiloCard(item + 1)"
					>
						<div class="about-col">
							<div
								v-if="experiencia.imagen !== null"
								class="img"
								:class="{ 'experience-image-with-logo': experiencia.logotipo }"
							>
								<img
									:src="experiencia.imagen || `img/experiencias/${experiencia.id}.png`"
									:alt="experiencia.imagen_alt || `Imagen ${experiencia.cargo}`"
									class="img-fluid"
								>
								<span v-if="experiencia.logotipo" class="experience-logo-badge">
									<img :src="experiencia.logotipo" :alt="experiencia.logotipo_alt || `Logo de ${experiencia.empresa}`">
								</span>
							</div>
							<div v-else class="experience-placeholder" aria-hidden="true">
								<span>&lt;/&gt;</span>
							</div>
							<h2 class="cargo">{{ experiencia.cargo }}</h2>
							<p class="descripcion p-2">{{ experiencia.descripcion }}</p>
							<p class="empresa p-2">
								{{ experiencia.empresa }}
							</p>

							<div class="d-flex justify-content-between align-items-center p-2 lapso">
								<small class="text-muted"><strong>{{ `${experiencia.inicio_mes} ${experiencia.inicio_anho}` }}</strong></small>
								<img
									v-for="(logo, i) in experiencia.logos"
									:key="i"
									:src="`img/logos/${logo}.png`"
									width="20"
									height="20"
									:alt="`Logo ${logo}`"
									:title="logo"
								>
								<small v-if="experiencia.fin_anho" class="text-muted"><strong>{{ `${experiencia.fin_mes} ${experiencia.fin_anho}` }}</strong></small>
							</div>
						</div>
					</div>
				</div>

				<SectionExpandButton
					:show="needsExpand"
					:expanded="sectionExpanded"
					expand-label="Ver toda la experiencia"
					collapse-label="Ver menos"
					@toggle="toggleSectionExpanded"
				/>
			</div>
		</section>
	</div>
</template>

<script>
import { mapState } from 'vuex'
import sectionPreview from '@/mixins/sectionPreview'
import SectionExpandButton from '@/components/SectionExpandButton.vue'

export default {
	name: 'Clients',
	components: { SectionExpandButton },
	mixins: [sectionPreview],
	computed: {
		...mapState(['clients']),
		previewLimits() {
			// lg: 4/fila (col-lg-3), md: 3/fila (col-md-4), sm: 2
			return { lg: 4, md: 3, sm: 2 }
		},
		totalCount() {
			return (this.clients.experiencias || []).length
		}
	},
	methods: {
		estiloCard(item) {
			const tiempo = item % 3
			switch (tiempo) {
			case 1:
				return '0.0s'
			case 2:
				return '0.1s'
			case 0:
				return '0.2s'
			default:
				return '0.0s'
			}
		}
	}
}
</script>

<style scoped>
#experiencia {
	background-size: cover;
	padding: 60px 0 40px 0;
	position: relative;
}

#experiencia::before {
	content: '';
	position: absolute;
	left: 0;
	right: 0;
	top: 0;
	bottom: 0;
	background: rgba(255, 255, 255, 0.92);
	z-index: 9;
}

#experiencia .container {
	position: relative;
	z-index: 10;
}

#experiencia .about-col {
	background: #fff;
	border-radius: 0 0 4px 4px;
	box-shadow: 0px 2px 12px rgba(0, 0, 0, 0.08);
	margin-bottom: 20px;
}

#experiencia .about-col .img {
	position: relative;
}

#experiencia .about-col .experience-image-with-logo {
	aspect-ratio: 16 / 9;
	overflow: hidden;
}

#experiencia .about-col .experience-image-with-logo > .img-fluid {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

#experiencia .about-col .img img {
	border-radius: 4px 4px 0 0;
}

.experience-logo-badge {
	position: absolute;
	top: 10px;
	left: 10px;
	z-index: 1;
	display: flex;
	align-items: center;
	max-width: calc(100% - 20px);
	padding: 4px 8px;
	border: 1px solid rgba(15, 23, 42, 0.08);
	border-radius: 4px;
	background: rgba(255, 255, 255, 0.96);
	box-shadow: 0 2px 8px rgba(15, 23, 42, 0.16);
}

.experience-logo-badge img {
	width: auto;
	height: 24px;
	max-width: 120px;
	object-fit: contain;
	border-radius: 0 !important;
}

.experience-placeholder {
	display: flex;
	align-items: center;
	justify-content: center;
	aspect-ratio: 16 / 9;
	border-radius: 4px 4px 0 0;
	background: linear-gradient(135deg, #f1f8f4, #dcefe4);
	color: #18d26e;
	font-size: 3rem;
	font-weight: 700;
}

#experiencia .about-col .icon {
	width: 32px;
	height: 32px;
	padding-top: 0px;
	text-align: center;
	position: absolute;
	border-radius: 50%;
	text-align: center;
	border: 2px solid #fff;
	left: 40%;
	bottom: 7px;
	transition: 0.3s;
}

#experiencia .about-col h2 {
	color: #000;
	text-align: center;
	font-weight: 700;
	font-size: 20px;
	padding: 0;
	margin: 40px 0 12px 0;
}

#experiencia .about-col h2 a {
	color: #000;
}

#experiencia .about-col h2 a:hover {
	color: #18d26e;
}

#experiencia .about-col p {
	font-size: 14px;
	line-height: 24px;
	color: #333;
	margin-bottom: 0;
	padding: 0 20px 20px 20px;
}

.cargo {
	min-height: 20px;
	height: auto !important;
	font-size: 80% !important;
	margin-top: 0.5rem !important;
	line-height: 1.5em !important;
}

.descripcion {
	min-height: 100px;
	height: auto !important;
	font-size: 70% !important;
	margin-top: 1.3rem !important;
	line-height: 1.5em !important;
	text-align: justify;
}

.empresa {
	min-height: 65px;
	height: auto !important;
	font-size: 55% !important;
	margin-top: 0.5rem !important;
	line-height: 1.5em !important;
	font-weight: bold;
}

.lapso {
	min-height: 30px;
	height: auto !important;
	font-size: 70% !important;
}

.preview-hidden {
	display: none !important;
}
</style>
