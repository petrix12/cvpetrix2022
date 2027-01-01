<template>
	<div>
        <section id="skills">
            <div class="container">
                <header class="section-header">
                    <h3>Tecnologías trabajadas</h3>
                    <p>{{ skills.texto }}</p>
                </header>
                <div class="row skills-content">
                    <div class="col-lg-6 mb-4" v-for="stack in skills.stacks" :key="stack.id">
                        <article class="skill-card h-100">
                            <div class="skill-heading">
                                <img :src="`img/stacks/${stack.img}`" :alt="stack.stack">
                                <h4>{{ stack.stack }}</h4>
                            </div>
                            <p>{{ stack.descripcion }}</p>
                            <div class="skill-tags">
                                <span v-for="tecnologia in stack.tecnologias" :key="tecnologia">{{ tecnologia }}</span>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>
	</div>
</template>

<script>
import { mapState } from 'vuex'

export default {
	name: 'Skills',
    computed: {
        ...mapState(['skills'])
    },
}
</script>

<style scoped>
.skill-card {
    padding: 1.5rem;
    background: #fff;
    border-left: 3px solid #18d26e;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.skill-heading {
    display: flex;
    align-items: center;
    min-height: 72px;
    margin-bottom: 1rem;
}

.skill-heading img {
    width: 72px;
    height: 72px;
    margin-right: 1rem;
    object-fit: contain;
}

.skill-heading h4 {
    margin: 0;
    color: #111;
    font-size: 1.1rem;
}

.skill-card p {
    color: #555;
}

.skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.skill-tags span {
    padding: 0.3rem 0.65rem;
    border-radius: 1rem;
    background: #f1f3f5;
    color: #333;
    font-size: 0.85rem;
}
</style>