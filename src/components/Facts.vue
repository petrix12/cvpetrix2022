<template>
	<div>
        <section id="facts"  class="wow fadeIn">
            <div class="container">
                <header class="section-header">
                    <h3>Experiencia en contexto</h3>
                    <p>{{ facts.texto }}</p>
                </header>
                <div class="row counters">
                    <div class="col-lg-6 col-6 text-center">
                        <span>{{ facts.desarrolloWebDesde }}</span>
                        <p>Experiencia profesional en desarrollo web desde</p>
                    </div>
                    <div class="col-lg-6 col-6 text-center">
                        <span>{{ facts.proyectosRecientes }}</span>
                        <p>Proyectos recientes con stacks distintos</p>
                    </div>
                </div>
                <div class="facts-img">
                    <img src="img/facts-img.png" alt="" class="img-fluid">
                </div>
            </div>
        </section>
	</div>
</template>

<script>
import { mapState } from 'vuex'

export default {
	name: 'Facts',
    computed: {
        ...mapState(['facts'])
    },
}
</script>