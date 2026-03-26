<template>
  <div class="login-split-container">
    <!-- Left Side: Immersive Brand Image -->
    <div class="login-visual" :style="{ backgroundImage: `url(${loginBg})` }">
      <div class="visual-overlay"></div>
      <div class="visual-content">
        <div class="logo-aura"></div>
        <GtoolsLogo width="320" height="32" class="login-logo-anim" />
        <p class="visual-tagline">Ingeniería Gastronómica para el restaurante moderno.</p>
      </div>
    </div>

    <!-- Right Side: Clean Login Form -->
    <div class="login-form-area">
      <div class="login-card-embedded">
        <!-- Mobile-only Logo -->
        <div class="mobile-logo-wrapper mobile-only">
          <GtoolsLogo width="240" height="24" />
        </div>

        <div class="login-header">
          <h1 class="login-title">Bienvenido</h1>
          <p class="login-subtitle">Introduce tus credenciales para continuar.</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <label>Email Profesional</label>
            <input type="email" class="form-control" placeholder="nombre@restaurante.com" required>
          </div>
          <div class="form-group">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <label>Contraseña</label>
              <a href="#" class="forgot-link">¿Olvidaste la contraseña?</a>
            </div>
            <input type="password" class="form-control" placeholder="••••••••" required>
          </div>

          <button type="submit" class="btn btn-primary login-btn">
            Iniciar Sesión
          </button>

          <div class="login-footer">
            <span>¿Eres nuevo?</span>
            <a href="#" class="signup-link">Solicitar demo</a>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import loginBg from '../assets/login-bg.png'
import GtoolsLogo from '../components/GtoolsLogo.vue'

const router = useRouter()

const handleLogin = () => {
  router.push('/')
}
</script>

<style scoped>
.login-split-container {
  display: flex;
  height: 100vh;
  width: 100%;
}

/* Left Side */
.login-visual {
  flex: 1.2;
  position: relative;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  overflow: hidden;
}

.visual-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(0,0,0,0.2) 100%);
  backdrop-filter: blur(3px);
}

.visual-content {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: 3rem;
  max-width: 500px;
  margin-top: -10vh; /* Lift logo up */
}

.logo-aura {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120%;
  height: 120%;
  background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%);
  filter: blur(20px);
  z-index: -1;
  opacity: 0.6;
}

.login-logo-anim {
  margin-bottom: 2rem;
  filter: drop-shadow(0 4px 10px rgba(0,0,0,0.1));
}

.visual-tagline {
  font-size: 1.25rem;
  font-weight: 400;
  color: #333; /* Darker text for light overlay */
  opacity: 0.9;
  letter-spacing: 0.05rem;
}

/* Right Side */
.login-form-area {
  flex: 0.8;
  background-color: var(--bg-main);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem;
}

.login-card-embedded {
  width: 100%;
  max-width: 400px;
}

.login-header {
  margin-bottom: 2.5rem;
}

.login-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  font-size: 0.95rem;
  color: var(--text-secondary);
}

.login-form .form-group {
  margin-bottom: 1.5rem;
}

.login-btn {
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  margin-top: 1.5rem;
  background-color: var(--accent-gold);
  border: none;
  font-weight: 700;
  justify-content: center;
  border-radius: var(--radius-md);
  letter-spacing: 0.5px;
}

.login-btn:hover {
  opacity: 0.9;
}

.login-footer {
  text-align: center;
  margin-top: 2.5rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

.forgot-link, .signup-link {
  color: var(--accent-gold);
  text-decoration: none;
  font-weight: 600;
}

.forgot-link:hover, .signup-link:hover {
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 1024px) {
  .login-split-container {
    background-image: url('../assets/login-bg.png');
    background-size: cover;
    background-position: center;
  }

  .login-visual {
    display: none;
  }
  
  .login-form-area {
    flex: 1;
    padding: 2rem;
    background-color: rgba(249, 249, 247, 0.7); /* Translucent cream */
    backdrop-filter: blur(10px);
  }

  .login-card-embedded {
    background: white;
    padding: 2.5rem;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
  }

  .mobile-logo-wrapper {
    display: flex;
    justify-content: center;
    margin-bottom: 2rem;
  }
}

@media (max-width: 480px) {
  .login-form-area {
    padding: 1.5rem;
  }
  .login-card-embedded {
    padding: 1.5rem;
  }
  .login-title {
    font-size: 1.75rem;
  }
}
</style>
