import { Link } from 'react-router-dom';
import { ArrowRight, FileCode2 } from 'lucide-react';
import { getTrainingNavItems } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { SEOHead } from '../components/SEOHead';

export function SitemapPage() {
  const { lang, t } = useLanguage();
  const trainingItems = getTrainingNavItems(lang);

  const siteRoutes = [
    {
      route: '/',
      title: t('Início – GWITC Angola', 'Home – GWITC Angola'),
      description: t(
        'Página principal com percursos formativos, campus em Angola, admissões e contacto directo.',
        'Main landing page with academic pathways, Angola campuses, admissions, and direct contact.'
      ),
    },
    {
      route: '/sistema-de-aprendizagem',
      title: t('Sobre Nós & Sistema de Aprendizagem', 'About Us & Learning System'),
      description: t(
        'Currículo Cambridge AO005 (Escola AGAPE), Inglês em todos os níveis, Informática e avaliação.',
        'Cambridge AO005 curriculum (AGAPE School), English at all levels, IT skills, and assessment.'
      ),
    },
    {
      route: '/treinamento-profissional',
      title: t('Treinamentos Profissionais', 'Professional Training'),
      description: t(
        'Catálogo completo de certificações NEBOSH, IOSH, OSHA, IRCA e Segurança Offshore/Industrial.',
        'Full catalogue of NEBOSH, IOSH, OSHA, IRCA, and Offshore/Industrial Safety certifications.'
      ),
    },
    {
      route: '/portfolio',
      title: t('Portfólio (@gwitc.angola)', 'Portfolio (@gwitc.angola)'),
      description: t(
        'Galeria de cerimónias de graduação, simulados de incêndio, workshops e vida académica.',
        'Gallery of graduation ceremonies, live fire drills, workshops, and academic life.'
      ),
    },
    {
      route: '/inscrever-se',
      title: t('Ficha de Inscrição (Matrículas)', 'Enrollment Application Form'),
      description: t(
        'Formulário online de matrícula escolar e profissional com validação de BI e classe pretendida.',
        'Online school & professional registration form with BI verification and class selection.'
      ),
    },
    {
      route: '/contacto',
      title: t('Contacto & Localização', 'Contact & Location'),
      description: t(
        'Telefones oficiais, e-mails, formulário com validação e mapa interactivo em Kilamba, Luanda.',
        'Official phone numbers, emails, validated contact form, and interactive map in Kilamba, Luanda.'
      ),
    },
  ];

  return (
    <div className="pt-32 pb-20">
      <SEOHead
        title={t('Mapa do Site & SEO | GWITC Angola', 'Sitemap & SEO | GWITC Angola')}
        description={t(
          'Índice completo de rotas e mapa XML para motores de busca da GWITC Angola.',
          'Complete route index and XML sitemap for search engines on GWITC Angola.'
        )}
        path="/sitemap"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#dcd8cb] pb-6">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
              {t('Navegação & Indexação SEO', 'Navigation & SEO Indexing')}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14532d] mt-2">
              {t('Mapa do Site (GWITC)', 'Sitemap (GWITC)')}
            </h1>
          </div>
          <a
            href="/sitemap.xml"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#14532d] bg-white border border-[#dcd8cb] rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:bg-[#eef3ec] transition-all duration-200 whitespace-nowrap"
          >
            <FileCode2 className="h-4 w-4" aria-hidden="true" />
            <span>{t('Abrir /sitemap.xml', 'Open /sitemap.xml')}</span>
          </a>
        </div>

        <div className="bg-white border border-[#dcd8cb] rounded-2xl overflow-hidden shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#14532d] text-white">
              <tr>
                <th className="py-3.5 px-5 font-semibold">{t('Rota', 'Route')}</th>
                <th className="py-3.5 px-5 font-semibold">{t('Secção', 'Section')}</th>
                <th className="py-3.5 px-5 font-semibold hidden md:table-cell">
                  {t('Conteúdo', 'Description')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dcd8cb]">
              {siteRoutes.map((item) => (
                <tr key={item.route} className="hover:bg-[#faf8f2]">
                  <td className="py-4 px-5 font-mono text-xs text-[#14532d] font-medium">
                    <Link to={item.route} className="hover:underline">
                      {item.route}
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-semibold text-[#14201a]">{item.title}</td>
                  <td className="py-4 px-5 text-[#4a5a50] hidden md:table-cell">
                    {item.description}
                  </td>
                </tr>
              ))}
              {trainingItems.map((sub) => (
                <tr key={sub.id} className="hover:bg-[#faf8f2]">
                  <td className="py-3.5 px-5 font-mono text-xs text-[#14532d]">
                    <Link to={sub.href} className="hover:underline">
                      {sub.href}
                    </Link>
                  </td>
                  <td className="py-3.5 px-5 font-medium text-[#14201a]">
                    {t('Treinamento', 'Training')} · {sub.label}
                  </td>
                  <td className="py-3.5 px-5 text-[#4a5a50] hidden md:table-cell">
                    {sub.summary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between text-xs text-[#4a5a50]">
          <span>
            {t(
              'Ficheiro robots.txt configurado em /robots.txt',
              'robots.txt configured at /robots.txt'
            )}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1 font-semibold text-[#14532d] hover:underline"
          >
            <span>{t('Voltar ao início', 'Back to home')}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
