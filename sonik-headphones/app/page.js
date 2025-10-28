import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>SONIK</div>
          <div className={styles.navLinks}>
            <a href="#products">Products</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <button className={styles.ctaButton}>Shop Now</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Experience Sound
            <span className={styles.accent}> Perfection</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Premium wireless headphones engineered for audiophiles
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.primaryButton}>Explore Collection</button>
            <button className={styles.secondaryButton}>Watch Video</button>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.headphoneDisplay}>
            <div className={styles.headphonePlaceholder}></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        <h2 className={styles.sectionTitle}>Why Choose Sonik</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🎵</div>
            <h3>Hi-Res Audio</h3>
            <p>Experience studio-quality sound with 40mm drivers and 20Hz-40kHz frequency range</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🔋</div>
            <h3>60Hr Battery</h3>
            <p>All-day listening with fast charging - get 5 hours playback in just 10 minutes</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🎧</div>
            <h3>Active ANC</h3>
            <p>Industry-leading noise cancellation blocks up to 40dB of ambient sound</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📱</div>
            <h3>Seamless Pairing</h3>
            <p>Connect instantly with Bluetooth 5.3 and multipoint connectivity</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className={styles.products}>
        <h2 className={styles.sectionTitle}>Our Collection</h2>
        <div className={styles.productsGrid}>
          <div className={styles.productCard}>
            <div className={styles.productImage}>
              <div className={styles.productPlaceholder} style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}></div>
            </div>
            <div className={styles.productInfo}>
              <h3>Sonik Pro</h3>
              <p>Flagship wireless headphones</p>
              <div className={styles.productPrice}>$399</div>
              <button className={styles.productButton}>Add to Cart</button>
            </div>
          </div>
          <div className={styles.productCard}>
            <div className={styles.productImage}>
              <div className={styles.productPlaceholder} style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}></div>
            </div>
            <div className={styles.productInfo}>
              <h3>Sonik Elite</h3>
              <p>Premium noise cancelling</p>
              <div className={styles.productPrice}>$299</div>
              <button className={styles.productButton}>Add to Cart</button>
            </div>
          </div>
          <div className={styles.productCard}>
            <div className={styles.productImage}>
              <div className={styles.productPlaceholder} style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}></div>
            </div>
            <div className={styles.productInfo}>
              <h3>Sonik Sport</h3>
              <p>Workout-ready earbuds</p>
              <div className={styles.productPrice}>$199</div>
              <button className={styles.productButton}>Add to Cart</button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className={styles.aboutContent}>
          <div className={styles.aboutText}>
            <h2>Crafted for Perfection</h2>
            <p>
              At Sonik, we believe that exceptional sound shouldn't be a luxury.
              Our team of audio engineers and designers work tirelessly to create
              headphones that deliver pristine audio quality, unmatched comfort,
              and timeless design.
            </p>
            <p>
              Every Sonik product undergoes rigorous testing to ensure it meets
              our exacting standards. From the materials we select to the tuning
              of each driver, we obsess over every detail.
            </p>
          </div>
          <div className={styles.aboutStats}>
            <div className={styles.stat}>
              <div className={styles.statNumber}>500K+</div>
              <div className={styles.statLabel}>Happy Customers</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Awards Won</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>98%</div>
              <div className={styles.statLabel}>Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/Newsletter Section */}
      <section id="contact" className={styles.newsletter}>
        <h2>Stay in the Loop</h2>
        <p>Get exclusive updates on new products, deals, and audio tips</p>
        <div className={styles.newsletterForm}>
          <input
            type="email"
            placeholder="Enter your email"
            className={styles.emailInput}
          />
          <button className={styles.subscribeButton}>Subscribe</button>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>SONIK</h3>
            <p>Premium audio for everyone</p>
          </div>
          <div className={styles.footerSection}>
            <h4>Products</h4>
            <a href="#">Headphones</a>
            <a href="#">Earbuds</a>
            <a href="#">Accessories</a>
          </div>
          <div className={styles.footerSection}>
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Warranty</a>
            <a href="#">Contact Us</a>
          </div>
          <div className={styles.footerSection}>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 Sonik. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
