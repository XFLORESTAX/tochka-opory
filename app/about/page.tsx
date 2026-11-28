import Image from 'next/image'
import { AuthorPortrait, SectionTitle } from '@/components/ui'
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
          <p>Учился на факультете психологии МГУ имени М. В. Ломоносова.</p>
        </div>
        <AuthorPortrait />
      </div>
    </section>
    <section className="section">
      <div className="wrap split">
        <div>
          <SectionTitle>Образование</SectionTitle>
          <p>Диплом МГУ в области психологического консультирования. Программа «Практическая психология и современные методы психотерапии» — 500 часов.</p>
          <p>Диплом даёт право на ведение профессиональной деятельности в сфере психологического консультирования.</p>
          <p>Среди дисциплин программы — психологическое консультирование, психология личности, когнитивно-поведенческая психотерапия и терапия принятия и ответственности (ACT).</p>
        </div>
        <a href="/images/about-diploma.jpg" aria-label="Открыть диплом в полном размере">
          <Image width={1100} height={825} sizes="(max-width: 750px) 100vw, 50vw" src="/images/about-diploma.jpg" alt="Диплом МГУ имени М. В. Ломоносова" style={{ width: '100%', height: 'auto', display: 'block' }} />
        </a>
      </div>
    </section>
    <figure className="wrap about-graduation-wrap">
      <div className="about-graduation-frame">
        <Image
          className="about-mgu-mark"
          width={146}
          height={219}
          src="/images/about-mgu-mark.png"
          alt="Эмблема МГУ имени М. В. Ломоносова"
        />
        <Image
          className="about-graduation"
          width={693}
          height={1178}
          sizes="(max-width: 600px) 148px, 200px"
          src="/images/about-graduation.jpg"
          alt="Сергей Чернобривец на выпуске у факультета психологии МГУ"
        />
      </div>
    </figure>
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
            <figcaption>Приложение к диплому — дисциплины и оценки</figcaption>
            <a href="/images/about-supplement-disciplines.jpg">
              <Image width={960} height={1280} src="/images/about-supplement-disciplines.jpg" alt="Вторая страница приложения к диплому МГУ с дисциплинами, часами и оценками" style={{ maxWidth: '100%', height: 'auto' }} />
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
