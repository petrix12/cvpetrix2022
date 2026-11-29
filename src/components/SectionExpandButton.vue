<template>
	<div v-if="show" class="section-expand">
		<button
			type="button"
			class="section-expand__btn"
			:aria-expanded="expanded ? 'true' : 'false'"
			@click="$emit('toggle')"
		>
			<span>{{ expanded ? collapseLabel : expandLabel }}</span>
			<svg
				class="section-expand__icon"
				:class="{ 'is-open': expanded }"
				width="16"
				height="16"
				viewBox="0 0 16 16"
				aria-hidden="true"
			>
				<path
					fill="currentColor"
					d="M3.2 5.6a.75.75 0 0 1 1.06-.05L8 9.06l3.74-3.51a.75.75 0 1 1 1.02 1.1l-4.25 4a.75.75 0 0 1-1.02 0l-4.25-4a.75.75 0 0 1-.04-1.05z"
				/>
			</svg>
		</button>
	</div>
</template>

<script>
export default {
	name: 'SectionExpandButton',
	props: {
		show: { type: Boolean, default: false },
		expanded: { type: Boolean, default: false },
		expandLabel: { type: String, default: 'Ver todos' },
		collapseLabel: { type: String, default: 'Ver menos' }
	},
	emits: ['toggle']
}
</script>

<style scoped>
.section-expand {
	display: flex;
	justify-content: center;
	margin-top: 1.25rem;
	padding-bottom: 0.25rem;
}

.section-expand__btn {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	padding: 0.65rem 1.35rem;
	border: 1px solid #cbd5e1;
	border-radius: 999px;
	background: #fff;
	color: #334155;
	font-size: 0.82rem;
	font-weight: 600;
	letter-spacing: 0.03em;
	text-transform: uppercase;
	cursor: pointer;
	transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.section-expand__btn:hover,
.section-expand__btn:focus-visible {
	border-color: #18d26e;
	color: #0f766e;
	background: #f0fdf4;
	box-shadow: 0 4px 14px rgba(24, 210, 110, 0.12);
	outline: none;
}

.section-expand__icon {
	transition: transform 0.25s ease;
}

.section-expand__icon.is-open {
	transform: rotate(180deg);
}
</style>
