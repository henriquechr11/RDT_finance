import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiMenu, FiX, FiPhone, FiMail, FiMapPin, FiInstagram, FiYoutube, FiFacebook, FiArrowRight, FiChevronDown, FiTarget, FiShield, FiTrendingUp, FiBookOpen, FiBriefcase, FiDollarSign } from 'react-icons/fi'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Quem Somos', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contato', href: '#contato' }
  ]

  const services = [
    {
      icon: <FiBookOpen />,
      title: 'Educação Financeira',
      description: 'Aprenda a investir com segurança e confiança. Cursos especializados para todos os níveis.'
    },
    {
      icon: <FiBriefcase />,
      title: 'Assessoria de Investimentos',
      description: 'Consultoria especializada para otimizar seus investimentos e maximizar retornos.'
    },
    {
      icon: <FiTarget />,
      title: 'Independência Financeira',
      description: 'Planejamento personalizado para você conquistar sua liberdade financeira.'
    }
  ]

  const products = [
    {
      title: 'Mapa Mental do Investidor',
      description: 'Guia completo para entender o mercado de investimentos',
      link: 'https://mapadoinvestidor.com.br/'
    },
    {
      title: 'Renda Passiva com Fundos Imobiliários',
      description: 'Aprenda a investir em FIIs e gerar renda mensal',
      link: '#'
    },
    {
      title: 'Valuation',
      description: 'Curso avançado de avaliação de empresas',
      link: '#'
    },
    {
      title: 'TechFinance',
      description: 'Tecnologia aplicada às finanças pessoais',
      link: 'https://techfinance.empreenderdinheiro.com.br/inicio'
    },
    {
      title: 'E-book',
      description: 'Livro digital com estratégias de investimento',
      link: 'https://mapadoinvestidor.com.br/ebook'
    },
    {
      title: 'Assessoria TechFinance',
      description: 'Consultoria financeira tecnológica personalizada',
      link: '#'
    }
  ]

  const blogPosts = [
    {
      image: 'home02.jpg',
      title: 'Aprenda a Investir com Sucesso',
      excerpt: 'Descubra as melhores estratégias para começar a investir hoje mesmo.'
    },
    {
      image: 'home03.jpg',
      title: 'Como alcançar a independência financeira',
      excerpt: 'Passo a passo para conquistar sua liberdade financeira.'
    },
    {
      image: 'about-bg.jpg',
      title: 'É possível ficar rico investindo?',
      excerpt: 'Mitos e verdades sobre enriquecer investindo para o futuro.'
    }
  ]

  const scrollToSection = (href) => {
    setIsMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const fadeInUp = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  return (
    <div className="app" ref={heroRef}>
      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('#home') }}>
            <img src="/assets/Logo-Original1-1-1.png" alt="RDT Finance" />
          </a>

          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.href) }}
              >
                {item.name}
              </a>
            ))}
          </nav>

          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>

          <a
            href="https://wa.me/5531972031329"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <FiPhone />
            <span>Fale Conosco</span>
          </a>
        </div>
      </header>

      <div className={`menu-overlay ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(false)}></div>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <motion.div className="hero-content" style={{ opacity: heroOpacity }}>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            RDT FINANCE
          </motion.h1>
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Venha aprender a investir em ativos geradores de renda passiva
          </motion.h2>
          <motion.h3
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            que colocam dinheiro no seu bolso
          </motion.h3>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Todos os meses, visando a conquista da sua independência financeira
          </motion.p>
          <motion.div
            className="hero-buttons"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <a href="#contato" onClick={(e) => { e.preventDefault(); scrollToSection('#contato') }} className="btn btn-primary">
              Agendar Consulta
            </a>
            <a href="#servicos" onClick={(e) => { e.preventDefault(); scrollToSection('#servicos') }} className="btn btn-outline">
              Nossos Serviços
            </a>
          </motion.div>
        </motion.div>
        <div className="hero-overlay"></div>
        <div className="scroll-indicator">
          <FiChevronDown />
        </div>
      </section>

      {/* Sobre Nós */}
      <section id="sobre" className="about-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2>Olá, somos a</h2>
            <h1 className="highlight">RDT FINANCE</h1>
          </motion.div>

          <div className="about-content">
            <motion.div
              className="about-image"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <img src="/assets/Fotos1.jpg" alt="RDT Finance Team" />
              <div className="about-image-overlay"></div>
            </motion.div>

            <div className="about-text">
              <p className="about-intro">
                Nosso foco é ajudar você a investir melhor para conquistar a sua independência financeira.
              </p>

              <motion.div
                className="mvv-grid"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <motion.div className="mvv-card" variants={fadeInUp} whileHover={{ scale: 1.02 }}>
                  <div className="mvv-icon">
                    <FiTarget />
                  </div>
                  <h3>Missão</h3>
                  <p>Proporcionar educação financeira aos brasileiros e brasileiras, ajudando-os na realização dos seus sonhos por meio de treinamento e assessoria de investimentos especializada.</p>
                </motion.div>

                <motion.div className="mvv-card" variants={fadeInUp} whileHover={{ scale: 1.02 }}>
                  <div className="mvv-icon">
                    <FiTrendingUp />
                  </div>
                  <h3>Visão</h3>
                  <p>Ser referência em educação financeira e soluções de investimentos no Brasil.</p>
                </motion.div>

                <motion.div className="mvv-card" variants={fadeInUp} whileHover={{ scale: 1.02 }}>
                  <div className="mvv-icon">
                    <FiShield />
                  </div>
                  <h3>Valores</h3>
                  <p>Integridade, transparência, confiança, credibilidade, independência, foco no cliente.</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="services-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2>Nossos Serviços</h2>
            <p>Soluções completas para sua jornada financeira</p>
          </motion.div>

          <motion.div
            className="services-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contato" onClick={(e) => { e.preventDefault(); scrollToSection('#contato') }} className="service-link">
                  Saiba mais <FiArrowRight />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="products-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2>Conheça Nossos Produtos e Serviços</h2>
          </motion.div>

          <motion.div
            className="products-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {products.map((product, index) => (
              <motion.a
                key={index}
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className="product-card"
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="product-icon">
                  <FiDollarSign />
                </div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <span className="product-link">
                  Acessar <FiArrowRight />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="blog-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2>Nosso Blog</h2>
            <p>Fique por dentro das melhores dicas sobre investimentos</p>
          </motion.div>

          <motion.div
            className="blog-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                className="blog-card"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="blog-image">
                  <img src={`/assets/${post.image}`} alt={post.title} />
                </div>
                <div className="blog-content">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt || post.description}</p>
                  <a href="#" className="blog-link">
                    Ler mais <FiArrowRight />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            className="blog-cta"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <a href="https://rdtfinance.com.br/blog/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Acessar o Blog
            </a>
          </motion.div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="contact-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2>Fale Conosco</h2>
            <p>Estamos prontos para ajudá-lo a conquistar seus objetivos financeiros</p>
          </motion.div>

          <div className="contact-grid">
            <motion.div
              className="contact-info"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="contact-item">
                <FiPhone className="contact-icon" />
                <div>
                  <h3>Telefone / WhatsApp</h3>
                  <a href="https://wa.me/5531972031329" target="_blank" rel="noopener noreferrer">
                    +55 (31) 97203-1329
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <FiMail className="contact-icon" />
                <div>
                  <h3>Email</h3>
                  <a href="mailto:contato@rdtfinance.com.br">
                    contato@rdtfinance.com.br
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <FiMapPin className="contact-icon" />
                <div>
                  <h3>Localização</h3>
                  <p>Belo Horizonte, MG</p>
                </div>
              </div>

              <div className="social-links">
                <a href="https://www.instagram.com/investidorsupimpa" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FiInstagram />
                </a>
                <a href="https://www.youtube.com/@investidorsupimpa" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FiYoutube />
                </a>
                <a href="https://www.facebook.com/mapamentaldoinvestidor" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FiFacebook />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="contact-cta"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <h3>Vamos construir sua independência financeira?</h3>
              <p>Entre em contato conosco e agende uma consulta especializada.</p>
              <a href="https://wa.me/5531972031329" target="_blank" rel="noopener noreferrer" className="whatsapp-btn-large">
                <FiPhone />
                FALE CONOSCO PELO WHATSAPP
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/assets/Logo-Original1-1-1.png" alt="RDT Finance" className="footer-logo" />
              <p>Educando brasileiros para a independência financeira através de investimentos conscientes.</p>
            </div>

            <div className="footer-links">
              <h4>Institucional</h4>
              <ul>
                <li><a href="#sobre" onClick={(e) => { e.preventDefault(); scrollToSection('#sobre') }}>Quem Somos</a></li>
                <li><a href="#servicos" onClick={(e) => { e.preventDefault(); scrollToSection('#servicos') }}>Serviços</a></li>
                <li><a href="#produtos" onClick={(e) => { e.preventDefault(); scrollToSection('#produtos') }}>Produtos</a></li>
                <li><a href="https://rdtfinance.com.br/blog/" target="_blank" rel="noopener noreferrer">Blog</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Cursos</h4>
              <ul>
                <li><a href="https://mapadoinvestidor.com.br/" target="_blank" rel="noopener noreferrer">Mapa Mental do Investidor</a></li>
                <li><a href="#">Renda Passiva com FIIs</a></li>
                <li><a href="#">Valuation</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Onde Nos Encontrar</h4>
              <ul>
                <li><a href="https://www.instagram.com/investidorsupimpa" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="https://www.youtube.com/@investidorsupimpa" target="_blank" rel="noopener noreferrer">YouTube</a></li>
                <li><a href="https://www.facebook.com/mapamentaldoinvestidor" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 RDT Finance. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App