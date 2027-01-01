<template>
	<div>
        <section id="call-to-action" class="wow fadeIn">
            <div class="container text-center">
                <h3>Hablemos de tu próximo reto</h3>
                <p>{{ accion.texto }}</p>
                <a class="cta-btn" href="#contact">Contáctame</a>
            </div>
        </section>
	</div>
</template>

<script>
import { mapState } from 'vuex'

export default {
	name: 'CallToAction',
    computed: {
        ...mapState(['accion'])
    },
}
</script>