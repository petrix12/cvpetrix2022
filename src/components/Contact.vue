<template>
	<div>
		<section id="contact" class="section-bg wow fadeInUp">
			<div class="container">
				<div class="section-header">
					<h3>Contáctame</h3>
					<p>{{ contact.texto }}</p>
				</div>

				<div class="row contact-info">
					<div class="col-md-4">
						<div class="contact-address">
							<i class="ion-ios-location-outline"></i>
							<h3>Dirección</h3>
							<address>{{ contact.direccion }}</address>
						</div>
					</div>
					<div class="col-md-4">
						<div class="contact-phone">
							<i class="ion-social-whatsapp-outline"></i>
							<h3>WhatsApp</h3>
							<p>
								<a :href="whatsappDirectUrl" target="_blank" rel="noopener noreferrer">{{ contact.movil }}</a>
							</p>
						</div>
					</div>
					<div class="col-md-4">
						<div class="contact-email">
							<i class="ion-ios-email-outline"></i>
							<h3>Email</h3>
							<p>
								<a :href="`mailto:${contact.mail}`">{{ contact.mail }}</a>
							</p>
						</div>
					</div>
				</div>

				<div class="wa-card">
					<div class="wa-card__head">
						<span class="wa-card__badge" aria-hidden="true">
							<i class="fa fa-whatsapp"></i>
						</span>
						<div class="wa-card__intro">
							<h4>Escríbeme por WhatsApp</h4>
							<p>Completa el formulario y se abrirá WhatsApp con el mensaje listo para enviar.</p>
						</div>
					</div>

					<form class="wa-form" @submit.prevent="sendWhatsApp">
						<div class="wa-form__row">
							<label class="wa-field">
								<span>Nombre <em>(opcional)</em></span>
								<input
									type="text"
									name="name"
									autocomplete="name"
									placeholder="Tu nombre"
									v-model.trim="from_name"
								/>
							</label>
							<label class="wa-field">
								<span>Email <em>(opcional)</em></span>
								<input
									type="email"
									name="email"
									autocomplete="email"
									placeholder="Opcional — puedo responderte por WhatsApp"
									v-model.trim="from_email"
								/>
							</label>
						</div>

						<label class="wa-field">
							<span>Mensaje</span>
							<textarea
								name="message"
								rows="5"
								placeholder="Cuéntame en qué puedo ayudarte…"
								v-model.trim="message"
								required
							></textarea>
						</label>

						<button type="submit" class="btn-whatsapp" :disabled="enviando">
							<i class="fa fa-whatsapp" aria-hidden="true"></i>
							<span>Enviar por WhatsApp</span>
						</button>

						<p class="wa-form__hint">
							Al continuar se abrirá WhatsApp Web o la app en tu dispositivo.
						</p>
					</form>
				</div>
			</div>
		</section>
	</div>
</template>

<script>
import { mapState } from 'vuex'

export default {
	name: 'Contact',
	data() {
		return {
			from_name: '',
			from_email: '',
			message: '',
			enviando: false
		}
	},
	computed: {
		...mapState(['contact']),
		whatsappPhone() {
			return (this.contact.whatsapp || '').replace(/\D/g, '')
		},
		whatsappDirectUrl() {
			const phone = this.whatsappPhone
			if (!phone) return this.contact.href_movil || '#'
			const greeting = encodeURIComponent('Hola Pedro, vi tu web y me gustaría contactarte.')
			return `https://wa.me/${phone}?text=${greeting}`
		}
	},
	methods: {
		sendWhatsApp() {
			if (!this.whatsappPhone) {
				alert('No hay número de WhatsApp configurado.')
				return
			}

			// Solo incluye nombre/email si el usuario los rellenó
			const lines = ['Hola Pedro, te contacto desde tu web.', '']
			if (this.from_name) lines.push(`*Nombre:* ${this.from_name}`)
			if (this.from_email) lines.push(`*Email:* ${this.from_email}`)
			if (this.from_name || this.from_email) lines.push('')
			lines.push('*Mensaje:*', this.message)

			const url = `https://wa.me/${this.whatsappPhone}?text=${encodeURIComponent(lines.join('\n'))}`
			this.enviando = true
			window.open(url, '_blank', 'noopener,noreferrer')
			window.setTimeout(() => {
				this.enviando = false
			}, 800)
		}
	}
}
</script>

<style scoped>
.wa-card {
	max-width: 720px;
	margin: 0.5rem auto 0;
	padding: 1.75rem 1.5rem 1.5rem;
	background: #ffffff;
	border: 1px solid #e8eef3;
	border-radius: 16px;
	box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
	box-sizing: border-box;
}

.wa-card__head {
	display: flex;
	align-items: flex-start;
	gap: 1rem;
	margin-bottom: 1.35rem;
	text-align: left;
}

.wa-card__badge {
	flex: 0 0 auto;
	width: 48px;
	height: 48px;
	border-radius: 14px;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	background: rgba(37, 211, 102, 0.12);
	color: #25d366;
	font-size: 1.55rem;
}

.wa-card__intro h4 {
	margin: 0 0 0.35rem;
	font-size: 1.15rem;
	font-weight: 700;
	color: #0f172a;
}

.wa-card__intro p {
	margin: 0;
	font-size: 0.92rem;
	line-height: 1.45;
	color: #64748b;
}

.wa-form {
	display: flex;
	flex-direction: column;
	gap: 1rem;
}

.wa-form__row {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 1rem;
}

.wa-field {
	display: flex;
	flex-direction: column;
	gap: 0.4rem;
	margin: 0;
	text-align: left;
}

.wa-field span {
	font-size: 0.8rem;
	font-weight: 600;
	letter-spacing: 0.02em;
	color: #334155;
}

.wa-field span em {
	font-style: normal;
	font-weight: 500;
	color: #94a3b8;
}

.wa-field input,
.wa-field textarea {
	width: 100%;
	margin: 0;
	padding: 0.75rem 0.9rem;
	border: 1px solid #dbe3ea;
	border-radius: 10px;
	background: #f8fafc;
	color: #0f172a;
	font-size: 0.95rem;
	line-height: 1.4;
	box-sizing: border-box;
	transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.wa-field input:focus,
.wa-field textarea:focus {
	outline: none;
	border-color: #25d366;
	background: #ffffff;
	box-shadow: 0 0 0 3px rgba(37, 211, 102, 0.18);
}

.wa-field textarea {
	resize: vertical;
	min-height: 120px;
}

.btn-whatsapp {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 0.55rem;
	width: 100%;
	margin-top: 0.25rem;
	padding: 0.9rem 1.25rem;
	border: 0;
	border-radius: 999px;
	background: #25d366;
	color: #ffffff !important;
	font-size: 1rem;
	font-weight: 700;
	letter-spacing: 0.01em;
	cursor: pointer;
	box-shadow: 0 10px 20px rgba(37, 211, 102, 0.28);
	transition: transform 0.15s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.btn-whatsapp i {
	font-size: 1.35rem;
	line-height: 1;
}

.btn-whatsapp:hover,
.btn-whatsapp:focus {
	background: #1ebe57;
	color: #ffffff !important;
	transform: translateY(-1px);
	box-shadow: 0 14px 24px rgba(37, 211, 102, 0.34);
}

.btn-whatsapp:disabled {
	opacity: 0.75;
	cursor: wait;
	transform: none;
}

.wa-form__hint {
	margin: 0;
	text-align: center;
	font-size: 0.8rem;
	color: #94a3b8;
}

@media (max-width: 767.98px) {
	.wa-card {
		padding: 1.35rem 1rem 1.25rem;
	}

	.wa-form__row {
		grid-template-columns: 1fr;
	}

	.wa-card__head {
		gap: 0.75rem;
	}
}
</style>
