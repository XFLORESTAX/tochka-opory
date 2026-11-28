import Image from 'next/image'
import { SectionTitle } from '@/components/ui'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata(
  'Обо мне',
  'Сергей Чернобривец. Образование в области практической психологии и психологического консультирования.',
  '/about',
)

export default function AboutPage() {
  return <>
    <section className="section sage">
      <div className="wrap split">
        <div>
          <p className="eyebrow"><span />ОБО МНЕ</p>
          <h1 className="page-heading">Сергей Чернобривец</h1>
          <p>В 2025 году я завершил программу профессиональной переподготовки «Практическая психология и современные методы психотерапии» на факультете психологии МГУ имени М. В. Ломоносова.</p>
        </div>
        <Image
          className="about-graduation"
          width={693}
          height={1178}
          sizes="(max-width: 420px) calc(100vw - 36px), 380px"
          src="/images/about-graduation.jpg"
          alt="Сергей Чернобривец на выпуске у факультета психологии МГУ"
        />
      </div>
    </section>
    <section className="section">
      <div className="wrap split">
        <div>
          <SectionTitle>Образование</SectionTitle>
          <p>Диплом о профессиональной переподготовке в области психологического консультирования. Объём программы — 500 часов.</p>
        </div>
        <a href="/images/about-diploma.jpg" aria-label="Открыть диплом в полном размере">
          <Image width={1100} height={825} sizes="(max-width: 750px) 100vw, 50vw" src="/images/about-diploma.jpg" alt="Диплом о профессиональной переподготовке МГУ имени М. В. Ломоносова" style={{ width: '100%', height: 'auto', display: 'block' }} />
        </a>
      </div>
    </section>
    <section className="section sage">
      <div className="wrap">
        <SectionTitle>Документы к диплому</SectionTitle>
        <div className="split">
          <figure>
            <figcaption>Приложение к диплому — 500 часов</figcaption>
            <a href="/images/about-supplement.jpg">
              <Image width={675} height={900} src="/images/about-supplement.jpg" alt="Приложение к диплому МГУ" style={{ maxWidth: '100%', height: 'auto' }} />
            </a>
          </figure>
          <figure>
            <figcaption>Сертификат о дополнительных дисциплинах — 120 часов</figcaption>
            <a href="/images/about-certificate.jpg">
              <Image width={622} height={900} src="/images/about-certificate.jpg" alt="Сертификат МГУ о дополнительных дисциплинах" style={{ maxWidth: '100%', height: 'auto' }} />
            </a>
          </figure>
        </div>
      </div>
    </section>
  </>
}
