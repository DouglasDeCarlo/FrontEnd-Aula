import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const [featuredProducts] = useState([
    {
      id: 1,
      name: "Vestido Elegance",
      category: "Feminino",
      price: 299.90,
      originalPrice: 399.90,
      image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400",
      rating: 4.8,
      reviews: 124,
      isNew: true,
      isSale: false
    },
    {
      id: 2,
      name: "Blazer Premium",
      category: "Masculino",
      price: 459.90,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1593032465175-4810b21b0bfb?w=400",
      rating: 4.9,
      reviews: 89,
      isNew: false,
      isSale: true
    },
    {
      id: 3,
      name: "Bolsa Couro Legítimo",
      category: "Acessórios",
      price: 189.90,
      originalPrice: 249.90,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
      rating: 4.7,
      reviews: 56,
      isNew: true,
      isSale: true
    },
    {
      id: 4,
      name: "Camisa Social Slim",
      category: "Masculino",
      price: 159.90,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400",
      rating: 4.6,
      reviews: 203,
      isNew: false,
      isSale: false
    }
  ]);

  const [categories] = useState([
    { name: "Feminino", count: 156, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400" },
    { name: "Masculino", count: 142, image: "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=400" },
    { name: "Acessórios", count: 89, image: "https://images.unsplash.com/photo-1567225557742-cf0a8234a42e?w=400" },
    { name: "Calçados", count: 67, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400" }
  ]);

  const [countdown, setCountdown] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 42
  });

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`star ${i <= rating ? 'filled' : ''}`}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-gradient"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">✦ Coleção Outono/Inverno 2026 ✦</span>
            <h1 className="hero-title">
              Redefina seu
              <span className="hero-title-accent"> Estilo</span>
            </h1>
            <p className="hero-description">
              Descubra peças exclusivas que combinam elegância atemporal com as últimas tendências da moda.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                Explorar Coleção
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path d="M5 12h14m-7-7l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/lookbook" className="btn btn-outline">
                Ver Lookbook
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Produtos Exclusivos</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10k+</span>
                <span className="stat-label">Clientes Satisfeitos</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4.9</span>
                <span className="stat-label">Avaliação Média</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <span>Role para descobrir</span>
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="categories">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Navegue por</span>
            <h2 className="section-title">
              <span>Categorias</span> em Destaque
            </h2>
            <p className="section-subtitle">
              Encontre exatamente o que você procura em nossa curadoria especial
            </p>
          </div>
          
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link to={`/category/${category.name.toLowerCase()}`} key={index} className="category-card">
                <div className="category-image-wrapper">
                  <img src={category.image} alt={category.name} className="category-image" />
                  <div className="category-overlay"></div>
                </div>
                <div className="category-info">
                  <h3 className="category-name">{category.name}</h3>
                  <span className="category-count">{category.count} produtos</span>
                  <span className="category-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Nossa Seleção</span>
            <h2 className="section-title">
              Produtos em <span>Destaque</span>
            </h2>
            <p className="section-subtitle">
              As peças mais desejadas da temporada, escolhidas especialmente para você
            </p>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  {(product.isNew || product.isSale) && (
                    <div className="product-badges">
                      {product.isNew && <span className="badge badge-new">Novo</span>}
                      {product.isSale && <span className="badge badge-sale">-20%</span>}
                    </div>
                  )}
                  <button className="product-wishlist" aria-label="Adicionar aos favoritos">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                  </button>
                  <img src={product.image} alt={product.name} className="product-image" />
                  <div className="product-actions">
                    <button className="btn-quick-view">Visualizar</button>
                    <button className="btn-add-cart">Adicionar</button>
                  </div>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <div className="product-rating">
                    <div className="stars">
                      {renderStars(product.rating)}
                    </div>
                    <span className="rating-count">({product.reviews})</span>
                  </div>
                  <div className="product-price">
                    <span className="current-price">
                      R$ {product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="original-price">
                        R$ {product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="view-all-container">
            <Link to="/products" className="btn-view-all">
              Ver Todos os Produtos
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M5 12h14m-7-7l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Banner Promocional */}
      <section className="promo-banner">
        <div className="container">
          <div className="promo-content">
            <div className="promo-text">
              <span className="promo-label">Oferta por Tempo Limitado</span>
              <h2 className="promo-title">
                Até <span>40% OFF</span> em Toda a Loja
              </h2>
              <p className="promo-description">
                Aproveite descontos imperdíveis em produtos selecionados. Oferta válida enquanto durarem os estoques!
              </p>
              <div className="promo-timer">
                <div className="timer-item">
                  <span className="timer-value">{String(countdown.days).padStart(2, '0')}</span>
                  <span className="timer-label">Dias</span>
                </div>
                <div className="timer-separator">:</div>
                <div className="timer-item">
                  <span className="timer-value">{String(countdown.hours).padStart(2, '0')}</span>
                  <span className="timer-label">Horas</span>
                </div>
                <div className="timer-separator">:</div>
                <div className="timer-item">
                  <span className="timer-value">{String(countdown.minutes).padStart(2, '0')}</span>
                  <span className="timer-label">Min</span>
                </div>
                <div className="timer-separator">:</div>
                <div className="timer-item">
                  <span className="timer-value">{String(countdown.seconds).padStart(2, '0')}</span>
                  <span className="timer-label">Seg</span>
                </div>
              </div>
              <Link to="/promocoes" className="btn btn-primary">
                Aproveitar Oferta
              </Link>
            </div>
            <div className="promo-decoration">
              <div className="promo-circle"></div>
              <div className="promo-circle-small"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg viewBox="0 0 24 24" width="32" height="32">
                  <path d="M20 7h-4.5A6.5 6.5 0 009 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/>
                  <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
                </svg>
              </div>
              <h3>Frete Grátis</h3>
              <p>Para compras acima de R$ 299 em todo Brasil</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg viewBox="0 0 24 24" width="32" height="32">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3>Pagamento Seguro</h3>
              <p>Ambiente 100% seguro com criptografia SSL</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg viewBox="0 0 24 24" width="32" height="32">
                  <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                </svg>
              </div>
              <h3>Até 12x Sem Juros</h3>
              <p>Parcele suas compras em até 12 vezes</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg viewBox="0 0 24 24" width="32" height="32">
                  <path d="M16 15v-1a4 4 0 00-4-4H8m0 0l3-3m-3 3l3 3m9 4v2a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h3"/>
                </svg>
              </div>
              <h3>Troca Fácil</h3>
              <p>Primeira troca grátis em até 30 dias</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-icon">✉</div>
            <h2 className="newsletter-title">
              Fique por dentro das <span>Novidades</span>
            </h2>
            <p className="newsletter-description">
              Assine nossa newsletter e receba ofertas exclusivas em primeira mão
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Seu melhor e-mail" 
                className="newsletter-input"
                required
              />
              <button type="submit" className="btn btn-primary">
                Inscrever-se
              </button>
            </form>
            <p className="newsletter-disclaimer">
              Ao se inscrever, você concorda em receber e-mails promocionais.
              Cancele a qualquer momento.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;