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
                                <span
                                    v-for="tecnologia in stack.tecnologias"
                                    :key="tecnologia"
                                    :class="technologyTagClass(tecnologia)"
                                >{{ tecnologia }}</span>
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
    methods: {
        technologyTagClass(tecnologia) {
            const name = tecnologia.toLowerCase()
            if (name.includes('laravel')) return 'tech-laravel'
            if (name.includes('vue')) return 'tech-vue'
            if (name.includes('javascript')) return 'tech-javascript'
            if (name.includes('php')) return 'tech-php'
            if (name.includes('node')) return 'tech-node'
            if (name.includes('angular')) return 'tech-angular'
            if (name.includes('react')) return 'tech-react'
            if (name.includes('mariadb')) return 'tech-mariadb'
            if (name.includes('mysql')) return 'tech-mysql'
            if (name.includes('postgres')) return 'tech-postgresql'
            if (name.includes('sql server')) return 'tech-sqlserver'
            if (name.includes('docker')) return 'tech-docker'
            if (name.includes('aws')) return 'tech-aws'
            if (name.includes('git')) return 'tech-git'
            return 'tech-neutral'
        }
    }
}
</script>

<style scoped>
.skill-card {
    padding: 1.25rem 1.5rem;
    background: #fff;
    border-left: 3px solid #18d26e;
    border-radius: 0.5rem;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.skill-heading {
    display: flex;
    align-items: center;
    min-height: 88px;
    margin-bottom: 0.75rem;
}

.skill-heading img {
    width: 88px;
    height: 88px;
    margin-right: 1rem;
    object-fit: contain;
}

.skill-heading h4 {
    margin: 0;
    color: #111;
    font-size: 1.1rem;
    font-weight: 700;
}

.skill-card p {
    color: #555;
    margin-bottom: 0.75rem;
}

.skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.skill-tags span {
    display: inline-flex;
    align-items: center;
    min-height: 1.75rem;
    padding: 0.2rem 0.55rem;
    border: 1px solid var(--tag-border, #dce5ef);
    border-radius: 999px;
    background: var(--tag-background, #f1f5f9);
    color: var(--tag-color, #475569);
    font-size: 0.8rem;
    font-weight: 600;
    line-height: 1.2;
}

.tech-laravel {
    --tag-color: #b42318;
    --tag-background: #fff1f0;
    --tag-border: #ffccc7;
}

.tech-vue {
    --tag-color: #18794e;
    --tag-background: #eaf8f1;
    --tag-border: #b7e4c7;
}

.tech-javascript {
    --tag-color: #665500;
    --tag-background: #fff8cc;
    --tag-border: #f0df81;
}

.tech-php {
    --tag-color: #4b4b8f;
    --tag-background: #f0effb;
    --tag-border: #d5d3f0;
}

.tech-node {
    --tag-color: #276738;
    --tag-background: #eef7ef;
    --tag-border: #c9e6d0;
}

.tech-angular,
.tech-sqlserver {
    --tag-color: #a32035;
    --tag-background: #fff0f2;
    --tag-border: #ffd0d8;
}

.tech-react,
.tech-mysql,
.tech-mariadb,
.tech-postgresql,
.tech-docker {
    --tag-color: #24618b;
    --tag-background: #edf6fc;
    --tag-border: #cde2f1;
}

.tech-aws {
    --tag-color: #805000;
    --tag-background: #fff6e8;
    --tag-border: #f0d7a8;
}

.tech-git {
    --tag-color: #a83822;
    --tag-background: #fff1ed;
    --tag-border: #f3d0c8;
}
</style>