
'use client';

import React, { useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, XCircle, Zap, Trophy, Printer, ShieldCheck, Star, ArrowRight, Clock, Infinity } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { TopCountdown } from '@/components/TopCountdown';
import Autoplay from 'embla-carousel-autoplay';

export default function LandingPage() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
    }
  }, []);

  const autoplayStickers = useMemo(() => Autoplay({ delay: 3000, stopOnInteraction: false }), []);
  const autoplayBenefits = useMemo(() => Autoplay({ delay: 3000, stopOnInteraction: false }), []);

  const benefits = [
    { title: "Seleção Completa", desc: "Mais de 900 figurinhas incluindo craques, seleções e raros.", icon: Trophy },
    { title: "Imprima em Casa", desc: "Arquivos otimizados para qualquer impressora doméstica.", icon: Printer },
    { title: "Qualidade HD", desc: "Cores vibrantes e detalhes nítidos de alta definição.", icon: Zap },
    { title: "Uso Ilimitado", desc: "Imprima quantas vezes quiser sem pagar a mais.", icon: Infinity },
    { title: "Entrega Instantânea", desc: "Receba o link de download segundos após a compra.", icon: Clock },
    { title: "Suporte 24h", desc: "Estamos aqui para garantir que sua coleção seja perfeita.", icon: ShieldCheck },
  ];

  const stickers = [
    PlaceHolderImages.find(img => img.id === 'sticker-neymar'),
    PlaceHolderImages.find(img => img.id === 'sticker-alisson'),
    PlaceHolderImages.find(img => img.id === 'sticker-bento-new'),
    PlaceHolderImages.find(img => img.id === 'sticker-marquinhos'),
    PlaceHolderImages.find(img => img.id === 'sticker-militao'),
  ].filter(Boolean);
  
  const testimonialImage = PlaceHolderImages.find(img => img.id === 'testimonial-user')?.imageUrl || "https://i.ibb.co/PZD0ZgMy/image.jpg";

  const handleScrollToOffer = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('oferta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background font-body selection:bg-primary selection:text-white overflow-x-hidden">
      <TopCountdown />

      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-12 md:py-24 px-4 bg-dot-pattern">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-center relative z-10 text-center">
          <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] md:text-sm font-bold uppercase tracking-wider mx-auto">
              <Zap className="w-3.5 h-3.5 md:w-4 md:h-4" /> Acesso Digital Imediato
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black leading-[1.1] tracking-tighter uppercase max-w-5xl mx-auto px-2 text-balance">
              <span className="text-primary">900</span> figurinhas da copa do mundo <span className="text-primary">2026</span>
            </h1>
            <p className="text-base md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4 text-balance font-medium">
              Pare de gastar fortunas com pacotinhos. Receba a coleção completa em alta definição pronta para imprimir.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 w-full max-w-md sm:max-w-none mx-auto">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-black h-14 md:h-20 px-6 md:px-12 text-sm md:text-2xl rounded-full shadow-2xl shadow-primary/30 group transition-all hover:scale-105 active:scale-95 cursor-pointer w-full sm:w-auto">
                <a href="#oferta" onClick={handleScrollToOffer}>
                  QUERO MEU KIT COMPLETO <ArrowRight className="ml-2 w-5 h-5 md:w-8 md:h-8 group-hover:translate-x-2 transition-transform" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Comparativo */}
      <section className="py-16 md:py-32 px-4 bg-secondary/30 border-y border-border/50">
        <div className="max-w-6xl mx-auto text-center space-y-12 md:space-y-20">
          <h2 className="text-2xl md:text-6xl font-black tracking-tighter uppercase px-4 max-w-4xl mx-auto leading-tight text-balance">Gaste Menos e <span className="text-primary">Colecione Mais</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 text-left max-w-5xl mx-auto">
            <Card className="bg-background/80 border-destructive/20 shadow-xl rounded-[2rem] overflow-hidden">
              <CardContent className="p-8 md:p-12 space-y-8">
                <h3 className="text-xl md:text-3xl font-black text-destructive flex items-center gap-3 uppercase tracking-tighter">
                  <XCircle className="w-8 h-8 shrink-0" /> O Problema:
                </h3>
                <ul className="space-y-6 text-base md:text-xl">
                  <li className="flex items-start gap-4 text-muted-foreground">
                    <span className="bg-destructive/10 p-1 rounded text-destructive shrink-0">❌</span> Pagar caro por apenas 5 figurinhas aleatórias
                  </li>
                  <li className="flex items-start gap-4 text-muted-foreground">
                    <span className="bg-destructive/10 p-1 rounded text-destructive shrink-0">❌</span> Ter centenas de figurinhas repetidas
                  </li>
                  <li className="flex items-start gap-4 text-muted-foreground">
                    <span className="bg-destructive/10 p-1 rounded text-destructive shrink-0">❌</span> Gastar meses para tentar completar o álbum
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-primary/20 shadow-xl rounded-[2rem] overflow-hidden">
              <CardContent className="p-8 md:p-12 space-y-8">
                <h3 className="text-xl md:text-3xl font-black text-primary flex items-center gap-3 uppercase tracking-tighter">
                  <CheckCircle2 className="w-8 h-8 shrink-0" /> A Solução:
                </h3>
                <ul className="space-y-6 font-bold text-base md:text-xl">
                  <li className="flex items-start gap-4">
                    <span className="bg-primary/10 p-1 rounded text-primary shrink-0">✅</span> Todas as figurinhas de uma única vez
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="bg-primary/10 p-1 rounded text-primary shrink-0">✅</span> Imprima quantas vezes quiser, em casa
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="bg-primary/10 p-1 rounded text-primary shrink-0">✅</span> Economia de centenas de reais garantida
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Galeria de Fotos */}
      <section className="py-16 md:py-32 px-4 bg-background overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-24 space-y-4">
            <h2 className="text-3xl md:text-7xl font-black tracking-tighter uppercase px-2">Qualidade <span className="text-primary">HD Impecável</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-2xl px-6 font-medium">Arquivos vetorizados e em alta resolução para um resultado profissional.</p>
          </div>

          <div className="relative">
            <Carousel
              plugins={[autoplayStickers]}
              opts={{
                align: "center",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {stickers.map((sticker, idx) => (
                  <CarouselItem key={idx} className="pl-4 basis-[75%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                    <div className="group overflow-hidden rounded-[2rem] border border-primary/20 shadow-2xl transition-all duration-700 hover:scale-105 bg-card">
                      <div className="aspect-[3/4.2] relative overflow-hidden">
                        {sticker && (
                          <Image
                            src={sticker.imageUrl}
                            alt={sticker.description}
                            fill
                            className="object-contain p-2 transition-all duration-700 group-hover:scale-110"
                            data-ai-hint={sticker.imageHint}
                            unoptimized
                          />
                        )}
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>

      {/* 4. Oferta Principal */}
      <section id="oferta" className="py-16 md:py-32 px-4 bg-dot-pattern scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border-4 border-primary/50 rounded-[2rem] sm:rounded-[3rem] p-6 md:p-20 text-center space-y-12 relative overflow-hidden shadow-[0_0_100px_rgba(34,197,94,0.2)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 px-6 sm:px-8 py-2 bg-primary text-white font-black text-[10px] sm:text-sm rounded-b-2xl sm:rounded-b-3xl uppercase tracking-widest z-20 whitespace-nowrap">
              OFERTA EXCLUSIVA DE LANÇAMENTO
            </div>
            
            <div className="space-y-6 pt-8 sm:pt-6">
              <h2 className="text-3xl md:text-7xl font-black tracking-tighter uppercase leading-tight px-2">KIT COMPLETO <span className="text-primary">2026</span></h2>
              <div className="flex flex-col items-center justify-center gap-2">
                <span className="text-lg md:text-4xl font-bold opacity-50 line-through">De R$ 97,00</span>
                <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2 sm:gap-3">
                  <span className="text-base md:text-3xl font-black uppercase opacity-80">Por apenas</span>
                  <span className="text-5xl sm:text-7xl md:text-[10rem] font-black text-primary tracking-tighter leading-none">R$ 9,90</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 text-left max-w-2xl mx-auto bg-background/40 p-6 md:p-10 rounded-2xl sm:rounded-3xl border border-border/50">
              {[
                "900+ Figurinhas HD",
                "Acesso Vitalício",
                "Updates Gratuitos",
                "Suporte Premium",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 font-bold text-sm sm:text-base md:text-xl">
                  <CheckCircle2 className="w-5 h-5 sm:w-8 sm:h-8 text-primary shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Button asChild size="lg" className="w-full h-14 sm:h-24 bg-primary hover:bg-primary/90 text-white font-black py-4 text-lg sm:text-4xl rounded-full shadow-2xl shadow-primary/40 group transition-all hover:scale-105 cursor-pointer">
                <a href="https://ggcheckout.app/checkout/v5/k7wlclAs0sUNo0ft1g3Y" target="_blank" rel="noopener noreferrer">
                  LIBERAR MEU ACESSO <ArrowRight className="ml-2 sm:ml-3 w-6 h-6 sm:w-12 sm:h-12" />
                </a>
              </Button>
            </div>

            <div className="pt-10 border-t border-border/50 flex flex-col items-center justify-center">
              <div className="flex items-center gap-4 sm:gap-5 text-left bg-secondary/20 p-5 sm:p-6 rounded-2xl sm:rounded-3xl w-full max-w-md">
                <ShieldCheck className="w-10 h-10 sm:w-20 sm:h-20 text-accent shrink-0" />
                <div>
                  <p className="font-black text-base sm:text-2xl uppercase tracking-tighter">Garantia Blindada</p>
                  <p className="text-[10px] sm:text-lg text-muted-foreground leading-snug">7 dias para testar ou seu dinheiro de volta na hora.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Benefícios */}
      <section className="py-16 md:py-32 px-4 overflow-hidden border-t border-border/50 bg-secondary/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-24 space-y-4">
            <h2 className="text-3xl md:text-6xl font-black tracking-tighter uppercase px-4 leading-tight">Por que escolher o <span className="text-primary">Mito</span>?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-2xl px-6 font-medium">A maior autoridade em colecionáveis digitais do Brasil.</p>
          </div>
          
          <div className="relative">
            <Carousel
              plugins={[autoplayBenefits]}
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4 py-4">
                {benefits.map((b, i) => (
                  <CarouselItem key={i} className="pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3">
                    <div className="group h-full p-8 md:p-12 rounded-[2.5rem] bg-card border border-border/50 hover:bg-secondary/40 transition-all duration-500 shadow-xl">
                      <div className="w-14 h-14 md:w-20 md:h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-8 transition-transform group-hover:scale-110">
                        <b.icon className="w-7 h-7 md:w-10 md:h-10" />
                      </div>
                      <h3 className="text-xl md:text-3xl font-black mb-4 uppercase tracking-tighter">{b.title}</h3>
                      <p className="text-sm md:text-xl text-muted-foreground leading-relaxed font-medium">{b.desc}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>

      {/* 6. Testemunhos */}
      <section className="py-20 md:py-32 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-7xl font-black text-center mb-20 md:mb-32 tracking-tighter uppercase px-4 leading-none">Voz da <span className="text-primary">Nação</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { name: "Lucas M.", text: "Incrível! Completei o álbum em uma semana imprimindo em papel fotográfico. Ficou perfeito.", rating: 5 },
              { name: "Carlos R.", text: "A economia é real. Gastaria uns 400 reais em pacotinhos pra ter metade dessas.", rating: 5 },
              { name: "Amanda T.", text: "Melhor presente pro meu filho. Qualidade das imagens é surpreendente no papel adesivo.", rating: 5 },
            ].map((t, i) => (
              <Card key={i} className="bg-secondary/20 border-border/50 p-8 md:p-12 space-y-8 flex flex-col justify-between rounded-[2rem] sm:rounded-[3rem] hover:border-primary/50 transition-all duration-300 shadow-xl">
                <div className="space-y-6">
                  <div className="flex gap-1.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 md:w-6 md:h-6 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-base md:text-2xl font-medium italic text-muted-foreground leading-relaxed">"{t.text}"</p>
                </div>
                <div className="flex items-center gap-5 pt-8 border-t border-border/50">
                  <Avatar className="w-12 h-12 sm:w-20 sm:h-20 border-4 border-primary/20">
                    <AvatarImage src={testimonialImage} alt={t.name} className="object-cover" />
                    <AvatarFallback className="bg-primary/20 text-primary font-black text-lg">{t.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="font-black text-primary text-sm sm:text-2xl leading-tight uppercase tracking-tighter">{t.name}</p>
                    <p className="text-[10px] sm:text-lg text-muted-foreground mt-1 font-bold">Colecionador VIP</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-16 md:py-24 px-4 text-center border-t border-border/50 bg-secondary/5">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Trophy className="w-6 h-6 md:w-10 md:h-10 text-primary" />
            <span className="text-2xl md:text-4xl font-black tracking-tighter uppercase">Mito da Copa</span>
          </div>
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-xs md:text-lg font-medium opacity-60 leading-relaxed px-4">
              © 2025 Mito da Copa. Produto Digital de Acesso Imediato. Todos os direitos reservados. 
            </p>
            <p className="text-[10px] md:text-sm opacity-40 leading-relaxed px-6">
              Este produto não possui vínculo oficial com a FIFA ou CBF. Imagens meramente ilustrativas para fins de coleção pessoal e entretenimento.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
