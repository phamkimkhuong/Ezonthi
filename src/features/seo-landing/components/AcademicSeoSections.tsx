import React from 'react';
import { ArrowRight, ArrowUpRight, BookOpenCheck, CheckCircle2, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SeoLandingPageConfig } from '@/seo/landingPages';
import { cn } from '@/utils/cn';

interface AcademicSeoSectionsProps {
  page: SeoLandingPageConfig;
  showLinks?: boolean;
}

export const AcademicSeoSections: React.FC<AcademicSeoSectionsProps> = ({ page, showLinks = true }) => {
  return (
    <>
      <section className="w-full space-y-6" aria-labelledby="academic-details-heading">
        <div className="max-w-2xl reveal-on-scroll">
          <div className="badge-capsule mb-2">
            <Compass size={14} />
            <span>Nội Dung Trọng Tâm</span>
          </div>
          <h2 id="academic-details-heading" className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            Thông tin chi tiết chương trình học
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 reveal-group">
          {page.sections.map(section => (
            <div key={section.heading} className="bento-card p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                    <BookOpenCheck size={20} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-foreground">{section.heading}</h3>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                  {section.paragraphs.map(paragraph => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2 pt-3 border-t border-border/70">
                    {section.bullets.map(item => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-foreground">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {showLinks && page.links.length > 0 && (
        <section className="w-full" aria-labelledby="seo-next-heading">
          <div className="flex items-center justify-between gap-4 mb-6 reveal-on-scroll">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-primary">Đường Dẫn Nhanh</p>
              <h2 id="seo-next-heading" className="mt-1 text-2xl sm:text-3xl font-black text-foreground tracking-tight">
                Khám phá các lộ trình liên quan
              </h2>
            </div>
          </div>

          <div className={cn(
            'grid sm:grid-cols-2 gap-4 reveal-group',
            page.links.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          )}>
            {page.links.map((link, index) => (
              <Link
                key={link.href + link.label}
                to={link.href}
                className="bento-card p-5 group flex flex-col justify-between hover:border-primary/60 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-black tracking-widest text-primary px-2 py-0.5 rounded-md bg-primary/10">
                      MỤC {String(index + 1).padStart(2, '0')}
                    </span>
                    <ArrowUpRight size={17} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <h3 className="mt-3 text-base font-black text-foreground group-hover:text-primary transition-colors">
                    {link.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted-foreground font-medium leading-relaxed line-clamp-2">
                    {link.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/70 text-[11px] font-extrabold text-primary flex items-center gap-1">
                  <span>Khám phá ngay</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
};
