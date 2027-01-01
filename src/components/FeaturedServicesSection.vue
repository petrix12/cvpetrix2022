<template>
    <div>
        <section id="featured-services">
            <div class="container">
                <header class="section-header">
                    <h3>Mi propuesta de valor</h3>
                </header>
                <div class="row">
                    <div class="col-lg-4 box" v-for="destacado in destacados" :key="destacado.id">
                        <i :class="destacado.icon"></i>
                        <h4 class="title">{{ destacado.servicio }}</h4>
                        <p class="description">{{ destacado.descripcion }}</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
	name: 'FeaturedServicesSection',
    computed: {
        ...mapState(['destacados'])
    },
    methods: {
        ...mapActions(['setDestacados']),
        
    }
}
</script>