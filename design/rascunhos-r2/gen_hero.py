# Hero A (prancha 01 da R2): troca o bloco do hero (de "<!-- 02 HERO" até antes de "<!-- 04 PROBLEMAS") por quatro camadas da própria CORE 3:
# anúncio, site, CLARA no chat e CRM por segmento. Mantém intactas as camadas decorativas e a seta "Role para explorar" do hero atual
# (tudo antes do contêiner de conteúdo), e o h1, o texto de apoio e os botões (texto e comportamento).
# Uso: python design/rascunhos-r2/gen_hero.py [caminho/do/index.html]   (padrão: site/index.html)
import sys, io, os, re
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
P = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'index.html')

COMENT = '<!-- 02 HERO (R2 · A, prancha 01: ecossistema em camadas com a própria CORE 3: anúncio, site, CLARA e CRM por segmento) -->'

CONTEUDO = '''  <div class="c3-h-wrap">
    <div class="c3-h-grid">
      <div data-hero-copy class="c3-h-copy">
        <h1 class="c3-h-h1">Seu negócio no próximo nível.</h1>
        <p class="c3-h-lead">Sites, automações, inteligência artificial e um sistema completo para organizar, atender, vender e crescer.</p>
        <div class="c3-h-btns">
          <button class="c3-fundo-prata" onClick="{{ openDiagTop }}" style="display:inline-flex;align-items:center;justify-content:center;gap:10px;background:linear-gradient(180deg,#FFFFFF 0%,#E4E4E8 48%,#C9C9CE 52%,#F2F2F4 100%);color:#000000;border:0;border-radius:999px;padding:14px 24px;font-size:15px;font-weight:600;cursor:pointer;box-shadow:inset 0 1px 0 #FFFFFF,inset 0 -1px 0 rgba(0,0,0,0.25),0 0 30px rgba(255,255,255,0.18);transition:transform .2s, box-shadow .2s;" style-hover="transform:translateY(-1px);box-shadow:inset 0 1px 0 #FFFFFF,inset 0 -1px 0 rgba(0,0,0,0.25),0 0 46px rgba(255,255,255,0.36);">Solicitar diagnóstico <span aria-hidden="true">→</span></button>
          <a class="c3-contorno c3-pilula" href="#solucoes" style="display:inline-flex;align-items:center;justify-content:center;gap:10px;background:rgba(255,255,255,0.04);color:#FFFFFF;border:1px solid rgba(255,255,255,0.55);border-radius:999px;padding:13px 24px;font-size:15px;font-weight:600;transition:background .2s;" style-hover="background:rgba(255,255,255,0.12);opacity:1;">Conhecer soluções</a>
        </div>
        <sc-if value="{{ hasWhats }}" hint-placeholder-val="{{ false }}">
        <a class="c3-h-wa" href="{{ waHref }}" target="_blank" rel="noopener noreferrer">
          <img width="24" height="24" src="assets/icons/message-circle.svg" alt=""><span>Converse com a nossa especialista no WhatsApp</span>
        </a>
        </sc-if>
        <ol class="c3-h-legenda" aria-label="Como a CORE 3 conecta o seu negócio">
          <li><b>1</b>Atrai</li><li><b>2</b>Apresenta</li><li><b>3</b>Atende</li><li><b>4</b>Organiza</li>
        </ol>
      </div>
      <div data-hero-vis class="c3-h-vis">
        <p class="c3-sr">Exemplo ilustrativo de como a CORE 3 conecta o seu negócio em quatro camadas: um anúncio atrai o cliente, o site apresenta a empresa, a CLARA atende na conversa e o sistema de gestão organiza as oportunidades por segmento: Clínicas e Saúde, Imobiliárias, Comércios e Prestadores de Serviços.</p>
        <div class="c3-h-stage" aria-hidden="true">
          <svg class="c3-h-lig" viewBox="0 0 640 700" preserveAspectRatio="none" focusable="false">
            <g style="animation-delay:.8s"><path d="M240 138 C 252 148, 284 150, 300 160"/><circle cx="240" cy="138" r="2.6"/><circle cx="300" cy="160" r="2.6"/></g>
            <g style="animation-delay:1.3s"><path d="M262 442 C 240 456, 218 462, 198 474"/><circle cx="262" cy="442" r="2.6"/><circle cx="198" cy="474" r="2.6"/></g>
            <g style="animation-delay:3.8s"><path d="M196 574 C 250 574, 282 556, 318 552"/><circle cx="196" cy="574" r="2.6"/><circle cx="318" cy="552" r="2.6"/></g>
          </svg>

          <div class="c3-h-pos c3-h-p1">
            <div class="c3-h-ad c3-h-fl">
              <div class="c3-h-lab"><span class="c3-h-n">1</span>Patrocinado · core3solution.com.br</div>
              <b>Tecnologia que impulsiona seu negócio</b>
              <p>Sites, automações e tecnologia para sua empresa vender mais e atender melhor.</p>
            </div>
          </div>

          <div class="c3-h-pos c3-h-p2">
            <div class="c3-h-scr">
              <div class="c3-h-pg">
                <div class="c3-h-bar"><span class="c3-h-brand"><img width="24" height="24" src="assets/c3-symbol.png" alt="">CORE 3</span><span class="c3-h-nav"><span>Problemas</span><span>Soluções</span><span>Segmentos</span></span></div>
                <div class="c3-h-pgb">
                  <div>
                    <span class="c3-h-eb">Tecnologia que impulsiona seu negócio</span>
                    <strong>Seu negócio no próximo nível.</strong>
                    <p>Sites, automações, inteligência artificial e um sistema completo para organizar, atender, vender e crescer.</p>
                    <span class="c3-h-mbtn">Solicitar diagnóstico →</span>
                  </div>
                  <div class="c3-h-art"><i></i></div>
                </div>
              </div>
            </div>
            <div class="c3-h-base"></div>
            <div class="c3-h-lab"><span class="c3-h-n">2</span>O site apresenta a empresa</div>
          </div>

          <div class="c3-h-pos c3-h-p3">
            <div class="c3-h-fone c3-h-fl">
              <div class="c3-h-chat">
                <div class="c3-h-ch"><span class="c3-h-av"><img width="24" height="24" src="assets/icons/message-square.svg" alt=""></span>CLARA</div>
                <div class="c3-h-b c3-h-bl" style="animation-delay:1.4s">{{ heroClara.oi }}</div>
                <div class="c3-h-b c3-h-bl" style="animation-delay:2.2s">{{ heroClara.q }}</div>
                <div class="c3-h-b c3-h-br" style="animation-delay:3s">{{ heroClara.ans }}</div>
                <div class="c3-h-selo">{{ heroClara.ok }}</div>
              </div>
            </div>
            <div class="c3-h-lab"><span class="c3-h-n">3</span>A CLARA atende</div>
          </div>

          <div class="c3-h-pos c3-h-p4">
            <div class="c3-h-crm c3-h-fl">
              <div class="c3-h-crmh"><b>Oportunidades</b><span>Exemplo ilustrativo</span></div>
              <div class="c3-h-mx">
                <span></span><span>Novo contato</span><span>Proposta</span><span>Fechado</span>
                <sc-for list="{{ heroCrm }}" as="r" hint-placeholder-count="4">
                  <div class="c3-h-row"><span>{{ r.t }}</span>
                    <sc-for list="{{ r.cells }}" as="c" hint-placeholder-count="3"><span class="c3-h-cel" data-k="{{ c.k }}"></span></sc-for>
                  </div>
                </sc-for>
              </div>
              <div class="c3-h-lab"><span class="c3-h-n">4</span>A gestão organiza</div>
            </div>
          </div>
        </div>
        <p class="c3-h-nota">Exemplo ilustrativo.</p>
        <!-- celular: o planeta fecha o hero, como antes; o setupWorld usa esta imagem para o "mundo" que atravessa a página -->
        <sc-if value="{{ isMobile }}" hint-placeholder-val="{{ false }}">
        <div aria-hidden="true" style="position:relative;width:calc(100% + 40px);margin:8px -20px 0;height:calc(100vw * 0.56);max-height:280px;overflow:hidden;">
          <img width="2400" height="1351" src="assets/hero/hero-horizon.webp" alt="" loading="lazy" style="position:absolute;left:50%;bottom:-4%;width:240%;height:auto;transform:translateX(-50%);mix-blend-mode:screen;filter:sepia(1) hue-rotate(160deg) saturate(2.6) brightness(0.95);animation:c3glow 7s ease-in-out infinite alternate;">
        </div>
        </sc-if>
      </div>
    </div>
  </div>
</section>

'''

s = open(P, encoding='utf-8').read()
a = s.index('<!-- 02 HERO'); b = s.index('<!-- 04 PROBLEMAS')
old = s[a:b]
assert '<!-- 03' not in old, 'há um bloco 03 entre o hero e Problemas: ajustar o gerador'
# tudo antes do contêiner de conteúdo (abertura da seção, camadas decorativas e seta) fica como está
m = re.search(r'^  <div (?:class="c3-h-wrap"|style="position:relative;z-index:2;width:100%;max-width:1320px)', old, re.M)
assert m, 'contêiner de conteúdo do hero não encontrado'
cabeca = old[:m.start()]
cabeca = re.sub(r'^<!-- 02 HERO[^\n]*-->', lambda _: COMENT, cabeca, count=1)
# a seta "Role para explorar" ganha uma classe (posição no CSS do hero, para não bater no palco); idempotente
cabeca = cabeca.replace('<a href="#problemas" aria-label="Rolar para a próxima seção" style="position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:3;',
                        '<a class="c3-h-cue" href="#problemas" aria-label="Rolar para a próxima seção" style="position:absolute;bottom:22px;z-index:3;')
novo = cabeca + CONTEUDO
s = s[:a] + novo + s[b:]
open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('hero', old.count('\n'), '->', novo.count('\n'), 'linhas')
