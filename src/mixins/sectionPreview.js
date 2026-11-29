/**
 * Muestra solo la primera fila de tarjetas y permite expandir el resto.
 * Cada componente define previewLimits: { lg, md, sm } y totalCount (computed).
 */
export default {
	data() {
		return {
			sectionExpanded: false,
			previewLimit: 3,
			_previewResizeTimer: null
		}
	},
	computed: {
		needsExpand() {
			return this.totalCount > this.previewLimit
		}
	},
	mounted() {
		this.syncPreviewLimit()
		window.addEventListener('resize', this.onPreviewResize)
	},
	beforeUnmount() {
		window.removeEventListener('resize', this.onPreviewResize)
		if (this._previewResizeTimer) clearTimeout(this._previewResizeTimer)
	},
	methods: {
		syncPreviewLimit() {
			const limits = this.previewLimits || { lg: 3, md: 2, sm: 2 }
			const w = window.innerWidth
			if (w >= 992) this.previewLimit = limits.lg
			else if (w >= 768) this.previewLimit = limits.md
			else this.previewLimit = limits.sm
		},
		onPreviewResize() {
			if (this._previewResizeTimer) clearTimeout(this._previewResizeTimer)
			this._previewResizeTimer = setTimeout(() => {
				const prev = this.previewLimit
				this.syncPreviewLimit()
				if (prev !== this.previewLimit && !this.sectionExpanded) {
					this.$nextTick(() => this.afterPreviewChange && this.afterPreviewChange())
				}
			}, 150)
		},
		isPreviewHidden(index) {
			return this.needsExpand && !this.sectionExpanded && index >= this.previewLimit
		},
		toggleSectionExpanded() {
			const willCollapse = this.sectionExpanded
			this.sectionExpanded = !this.sectionExpanded

			this.$nextTick(() => {
				if (this.afterPreviewChange) this.afterPreviewChange()

				if (willCollapse) {
					const anchor = this.$el.querySelector('[data-expand-anchor]')
					if (anchor) {
						const header = document.querySelector('#header')
						const offset = header ? header.offsetHeight + 12 : 12
						const top = anchor.getBoundingClientRect().top + window.pageYOffset - offset
						window.scrollTo({ top, behavior: 'smooth' })
					}
				}
			})
		}
	}
}
