import { useEffect, useState } from 'react'

const keyPrograms = [
  {
    title: 'Sustainable Agriculture Training',
    detail:
      'Workshops on soil health, composting, and water conservation for farmers in Kwassam, Kaduna State.'
  },
  {
    title: 'Out-grower Program & Support',
    detail:
      'Access to high-yield inputs for smallholder farmers, with strong focus on rice and ginger production.'
  },
  {
    title: 'Ginger Rehabilitation',
    detail:
      'Distribution of disease-resistant ginger seeds to recover from the major fungal blight in Nigeria.'
  },
  {
    title: 'Value Chain Development',
    detail:
      'DeBranch Rice Mills processes paddy rice for better quality and stronger local market access.'
  },
  {
    title: 'Focus on Youth & Women',
    detail:
      'Active inclusion of women in agriculture and strong youth participation in agripreneurship.'
  }
]

const impactAreas = [
  'Improved seed access',
  'Soil health education',
  'Climate-smart farming techniques',
  'Rice and ginger productivity growth',
  'Local food security support'
]

const galleryImageUrls = [
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/575123908_122174448698589619_7800809256485821914_n.jpg?stp=c0.65.883.883a_dst-jpg_s206x206_tt6&_nc_cat=103&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeHWU_6P3zZHkuQR83EXkZLmilka7FDjS9qKWRrsUONL2mKTZJHwp2BlOBT9nAIzTv_B1lFf2GrEEh5vJcMXuLgu&_nc_ohc=6OGS9hEEasgQ7kNvwFP4rZ-&_nc_oc=AdleKHTweerAALwRJpRwN3QYhrIck2XJ8FHpYwSfy5qcdvu4RLY4NbX21sdiKE1NELA&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=-vhGbEfLQRXZILHhJDxuMA&_nc_ss=8&oh=00_Afu6-MHk6jP6UA_fnzOUqtiqtOnpzSm6niBGDaiphzQrqQ&oe=69AA3A79',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/578274803_122174448692589619_8436388004622806930_n.jpg?stp=c0.65.883.883a_dst-jpg_s206x206_tt6&_nc_cat=103&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeEEm8VtjS55hQzr3IqdtxZ71-Li52q2MfvX4uLnarYx-0WwDOaP20una_P-_41e4aJ5Jht4QAaNAoDzYxjc7GbE&_nc_ohc=bKwhQFswNSwQ7kNvwH_7JuS&_nc_oc=Adm19M8a5u7S2HFZ51yLVYSqmXYRaC-0f_Fb-PoQQu68n4Zi3_byYlHYv1ZI66pJPFQ&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=-vhGbEfLQRXZILHhJDxuMA&_nc_ss=8&oh=00_AfvCWBH7Pw3ubf5F_c09p8Gqnahs8tJQqa-muukcG2844A&oe=69AA45CC',
  'https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/576995431_122174448632589619_6330487750877761053_n.jpg?stp=c0.65.883.883a_dst-jpg_s206x206_tt6&_nc_cat=108&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeFnZoydhGgbzgmjm6aZ9YDJkhmiAkI2GKKSGaICQjYYokd39V9IRJRomP6kQ_Rsmh5MRwlQQtc3ajq0RT7E4K0N&_nc_ohc=VHd5p2IoN18Q7kNvwHhMj-B&_nc_oc=AdkTwQbicmEMZDdGkpPaOO5lca-qtz6ycGkRYREKjASO1BlgcyZETMKSk_SzbGktOOs&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=-vhGbEfLQRXZILHhJDxuMA&_nc_ss=8&oh=00_AfsHtanHTgVePZd0iY9jXhYPOAkCRdzyeQReUbWRmQROXw&oe=69AA3C86',
  'https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/578247009_122174448626589619_4696229528147540297_n.jpg?stp=c0.65.883.883a_dst-jpg_s206x206_tt6&_nc_cat=110&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeECBg_v421U6nepEMmmQbdafUJiqjHDCgF9QmKqMcMKAfBoeAukSI8ptjRqfUROGadf2EkyvIO70ifB3oI54NPL&_nc_ohc=34-8N6C928YQ7kNvwEkKaCA&_nc_oc=Adkm8wMp1DebynD_pt6Jc_etxD4Qkl_PQvOlPkmiyMd7CyPOL1zODCfIRPH4OGAOGN4&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=-vhGbEfLQRXZILHhJDxuMA&_nc_ss=8&oh=00_AfsZafbPEgwV7fi9dD9Sb3xAMckpwABMUyFvr4pk5RsWWA&oe=69AA37C5',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/577836732_122174447702589619_7966599689545707955_n.jpg?stp=c126.0.768.768a_dst-jpg_s206x206_tt6&_nc_cat=105&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeEqIyXDd0CHVupRWaHCOUVrk27xvvdek9mTbvG-916T2QG2lPrvZP3cRiPwMfaLGLCLKM-QSG5LHPei9I_VVAAH&_nc_ohc=wnWeopgQmIoQ7kNvwFORa-X&_nc_oc=AdkHc5Pw0pgmwQR0DkeW56iL-hSiY3z8Ai30vfXu0-ZWPrFvScNDayaJ5BdDQqzzHnE&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=-vhGbEfLQRXZILHhJDxuMA&_nc_ss=8&oh=00_Aftxt9dW8HRI77ybUegEwsQhSJn4itY9ynadYDODWXX_7A&oe=69AA2765',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/577405035_122174447696589619_1870192318945696229_n.jpg?stp=c159.0.963.963a_dst-jpg_s206x206_tt6&_nc_cat=103&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeE8_PVdUbx-lXB-aRVBKRL2ZQqBSiwdvxVlCoFKLB2_FZwE3rz8NkDAog5aCDTe9B5-QkQwkFOVcscBj4ioz_xh&_nc_ohc=ZJ9uABvnIJMQ7kNvwGpjOPd&_nc_oc=AdnbKWWRSSiIZgsQXrxVgOeLAU4bk53iw_w2vpf6CnhCwitAO-mcPZu8I6wNuDGxeRs&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=-vhGbEfLQRXZILHhJDxuMA&_nc_ss=8&oh=00_AfvxscJjvdaMptYeR6l2w6QSh6CJZvGu2kzy88Wx4jnN8g&oe=69AA4398',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/578094409_122174447666589619_1615137698992586646_n.jpg?stp=c126.0.768.768a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeEfVDAWfdnZquW3y_KljzuX0TUZD5Pf9TDRNRkPk9_1MFnfsgCAsJSqfjYz6yUlFJeQDtWR3gaHos8IKwIvrQui&_nc_ohc=7Z-knW6kYRQQ7kNvwGRj-YN&_nc_oc=AdkqQOrzt15k5w0JNb9pTrKCTDXL8-ZJnxxuTX9JZ79GId7XmphvZsNFQE1hXE4YPj4&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=-vhGbEfLQRXZILHhJDxuMA&_nc_ss=8&oh=00_Aft-OSLNNZf1K930xcOjpidX0naklQY9DRFz3Nc_HisM6w&oe=69AA48BF',
  'https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/576506687_122174447660589619_3585360325242062292_n.jpg?stp=c159.0.963.963a_dst-jpg_s206x206_tt6&_nc_cat=109&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeETb4Mx46fmZ5pgzqK2f-fyvE7YGirUU7e8TtgaKtRTtzEciwDGcpyLen8qwtePJgYxM6Tv94j06N4OoV553_DT&_nc_ohc=_KNBSszOAUsQ7kNvwEEmujd&_nc_oc=Adne5QVnIxX2xN9eibX9dSTPo58djA3YLdjArF-94NiB0PuaFHSdSDU8Vn6fDhD5kyI&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=xjoFgaZ9HZXJFOg_B-hEAg&_nc_ss=8&oh=00_AfvaLqgelK3UwK4TtPKcOGencLs_i0sdRAo6MiKTA6HHZg&oe=69AA2AFB',
  'https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/570991647_122172280742589619_7730045056701758283_n.jpg?stp=dst-jpg_s206x206_tt6&_nc_cat=110&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeGoB13Q1mmET2TvHgmO2CjCrG5huXz-PfWsbmG5fP499SnB23zUJUxarnKR5oo56lYvbEn8nuk-j4eu6UU-PsBc&_nc_ohc=gYq2w6P6x3oQ7kNvwEdEjxA&_nc_oc=AdlzBgYfxOy5cImTv7X24U2NRVJBAa_Qp26HbqtlQg3aY3eVy9ZQUUm8kGCCGt-oVfg&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=YjH4jvS_1uyKvbwAQ9yYfg&_nc_ss=8&oh=00_Afs89XkOyXV-yYO29z3odeGcB7uXe1U7eoJQYyzNCrMlJg&oe=69AA52BD',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/557617158_122169515960589619_1747533730424987655_n.jpg?stp=c0.112.740.740a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeGSQwzlVXsiO3UZn92bdlFOYoXvPZQIRG9ihe89lAhEb0InaWSlsyGKTsOdICHPhJOQ7pjSZBgefyuI3Mj2ZKl1&_nc_ohc=bongFi004gAQ7kNvwEBKrMZ&_nc_oc=AdkGe3hq0f_rYiw9HcmTq7V6tPxZGsQl8tq74Djmw-zV9iPiT4k7unoGeRQpKa3xGk8&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=rSD8psWQk-yA2spzGYvVoQ&_nc_ss=8&oh=00_AfsP4Ngt0bXkIjT9ykLbJQbZrbl5D4Vy9JIm8ErnVPUbng&oe=69AA4F5C',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/559267456_122169515948589619_2878008997728749236_n.jpg?stp=c0.112.740.740a_dst-jpg_s206x206_tt6&_nc_cat=102&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeFdYRNfmSjmolgSPmLR0ZlHH7K3RfOi2nYfsrdF86LadgkB6xRlCHKay7zX7pBpTFDExL04_43yhwTx3BcfeRkZ&_nc_ohc=3hwYwTBCd1EQ7kNvwGO_dvG&_nc_oc=Admwftu2jK4DrqexuLrq_hAVIlxx3Grrwr45OmV5SApE9qi07oAXDeQZgu1gB0xVQU0&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=6mvey8lUx2AnlPZqJsbpJQ&_nc_ss=8&oh=00_Aft6B6-gBg4zxrhsmcaVTgft5I2bNzFOLn0VPJU182mJrw&oe=69AA38D3',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/558068309_122169515930589619_2828760687172031491_n.jpg?stp=c0.112.740.740a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeEN_mIRqk7HItkDIjsRE5ThTMfs7w_PIwZMx-zvD88jBolFZASsYm5oIfPXRs2O63u3JsSuUH6CSpyIxwVumt4q&_nc_ohc=11sc2ri5aGAQ7kNvwFSGIIB&_nc_oc=Adk0ERevL-KTK_HjN1PAl6CtcpFTpB-LDEHh6zzNWvClYw23BJtog0uPDWgBx8eofRw&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=6mvey8lUx2AnlPZqJsbpJQ&_nc_ss=8&oh=00_AfsYkfb53JiT1nZzSNDxdRp3svtvUbWZaBlVBLJ4Ac8Afw&oe=69AA4BEA',
  'https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/558358725_122169515900589619_1626868718800238948_n.jpg?stp=c0.112.740.740a_dst-jpg_s206x206_tt6&_nc_cat=108&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeG1QgQDxgW7JcHfhOUzj8KYJVf5DjgUSHUlV_kOOBRIdb4AWhhXkGVME5LUrvw6EexJ8enn1e_nZWdiTtLcOImN&_nc_ohc=5aKNQl25BzsQ7kNvwH29izv&_nc_oc=Adnnypev3o2EroOQXJaa5pQx9aaqGsGwzRCtM6ohRB24btpQKBzACccESzNSQNI5Cgs&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=6mvey8lUx2AnlPZqJsbpJQ&_nc_ss=8&oh=00_AfsnmqRX9_wJP-VqS14s1kwTniV-x4KZ8zl8vSyojHAKXg&oe=69AA258D',
  'https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/556874088_122169515906589619_9131794413683673430_n.jpg?stp=c0.112.740.740a_dst-jpg_s206x206_tt6&_nc_cat=109&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeH3UW1AIdXaSouutdouMn9KGILCWaMI8bwYgsJZowjxvLuSuY8Qb2d2wvQk23ecqLtgA-k-ueID015uyYTGvR1_&_nc_ohc=OETn0pOnJAQQ7kNvwGMPr_z&_nc_oc=Adn2_AHWU7vUljbr3BjDQbfqTQ2K0OabgFsPr2gOcudBaoWGaZ48X9LCEc_S_-DHYzo&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=6mvey8lUx2AnlPZqJsbpJQ&_nc_ss=8&oh=00_AfvTvWHeIE6cu98cBFQNDTHXF2WR1rDvLgLyLssm2lK6AA&oe=69AA3AC6',
  'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/494744640_122152422944589619_1262749116346315153_n.jpg?stp=c0.132.1200.1200a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=5df8b4&_nc_eui2=AeH-diWXEB8q0m8JPlEat3-Vy5j0BbJgZhfLmPQFsmBmFzuWVspZouBPBvsSXMXdVj3QO-7LsceSHSGYhXLagbTG&_nc_ohc=mSg-AmKLlhwQ7kNvwGBqfvS&_nc_oc=AdlKrHiSE6dUyyJzYNt8c9AF7WG6PQSNEVoxUBZ6HYA7iOMFmDN0al6YInHO97TmJ74&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=K4EJLREcG3j4CBLvvzCnFg&_nc_ss=8&oh=00_AfsDpZI522FAzhtOcQxDqUm6cYbH5jl04HfOlnDjTtQeLg&oe=69AA5A1D'
]

const galleryPhotos = galleryImageUrls.map((image, index) => ({
  title: `Farm and Program Activity ${index + 1}`,
  image
}))

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showAllPhotos, setShowAllPhotos] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const progress = max > 0 ? window.scrollY / max : 0
      setScrollProgress(progress)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const visibleGalleryPhotos = showAllPhotos
    ? galleryPhotos
    : galleryPhotos.slice(0, 8)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="page">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
      />
      <header className="hero">
        <div className="hero-overlay" />
        <nav className="topbar">
          <div className="brand-mark">
            <img src="/debranch.jpg" alt="DeBranch Farmers logo" />
          </div>
          <div className="brand-copy">
            <p className="eyebrow">Kaduna, Nigeria</p>
            <h1>DeBranch Farmers Ltd</h1>
          </div>
        </nav>

        <div className="hero-content reveal in-view">
          <h2>
            Youth-led agribusiness transforming smallholder farmers into
            agripreneurs.
          </h2>
          <p>
            DeBranch Farmers Ltd provides sustainable training, input support,
            and climate-smart rice and ginger cultivation systems to strengthen
            local food security.
          </p>
          <div className="hero-tags">
            <span>Rice</span>
            <span>Ginger</span>
            <span>Smallholder Support</span>
            <span>Climate-Smart Agriculture</span>
          </div>
        </div>
      </header>

      <main>
        <section className="section grid-two profile reveal">
          <article className="card reveal">
            <p className="eyebrow">Company profile</p>
            <h3>Who they are</h3>
            <p>
              DeBranch Farmers Ltd is a Nigerian-based agribusiness led by CEO
              Sandra Victor-Gwafan. The company works with farmers in Kaduna to
              build practical, sustainable, and profitable farming systems.
            </p>
          </article>

          <article className="card accent reveal">
            <p className="eyebrow">Core mission</p>
            <h3>From farmer to agripreneur</h3>
            <p>
              Empower smallholder farmers with technical knowledge, improved
              inputs, and value-chain access so they can increase productivity,
              quality, and income.
            </p>
          </article>
        </section>

        <section className="section reveal">
          <div className="section-head reveal">
            <p className="eyebrow">Key aspects</p>
            <h3>Programs and interventions</h3>
          </div>

          <div className="program-grid">
            {keyPrograms.map((program) => (
              <article className="program-card reveal" key={program.title}>
                <h4>{program.title}</h4>
                <p>{program.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section impact reveal">
          <div className="section-head reveal">
            <p className="eyebrow">Impact focus</p>
            <h3>What DeBranch strengthens</h3>
          </div>

          <ul className="impact-list">
            {impactAreas.map((item) => (
              <li className="reveal" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="section gallery reveal">
          <div className="section-head reveal">
            <p className="eyebrow">Gallery</p>
            <h3>Farm and program photos</h3>
          </div>

          <div className="gallery-grid">
            {visibleGalleryPhotos.map((photo) => (
              <article className="gallery-card reveal" key={photo.image}>
                <img src={photo.image} alt={photo.title} loading="lazy" />
                <p>{photo.title}</p>
              </article>
            ))}
          </div>
          {galleryPhotos.length > 8 ? (
            <button
              type="button"
              className="gallery-toggle"
              onClick={() => setShowAllPhotos((prev) => !prev)}
            >
              {showAllPhotos ? 'See less' : 'See more'}
            </button>
          ) : null}
        </section>

        <section className="section contact reveal">
          <div className="section-head reveal">
            <p className="eyebrow">Contact</p>
            <h3>Partner or train with DeBranch</h3>
            <p>
              Send your details and the DeBranch Farmers team will reach out for
              training, input support, or partnership opportunities.
            </p>
          </div>

          <form className="contact-form reveal">
            <label>
              Full name
              <input type="text" placeholder="Your full name" required />
            </label>
            <label>
              Email address
              <input type="email" placeholder="you@example.com" required />
            </label>
            <label>
              Phone number
              <input type="tel" placeholder="+234..." />
            </label>
            <label>
              Location
              <input type="text" placeholder="City, State" />
            </label>
            <label className="full-width">
              Message
              <textarea
                rows="5"
                placeholder="Tell us what support or collaboration you need."
                required
              />
            </label>
            <button type="submit" className="contact-submit">
              Send request
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>DeBranch Farmers Ltd</p>
        <p>Youth-led agribusiness in Kaduna, Nigeria</p>
      </footer>
    </div>
  )
}
