# Fase 6: gera o template de Operação B (ficha da Marina + quadro de oportunidades + 79/31/17) e Segmentos B (tablist + 3 telas por segmento)
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
import os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'index.html')

# ---------------- OPERAÇÃO B ----------------
OP = '''<!-- 06 OPERAÇÃO CONECTADA (R2 · B, prancha 06: um contato, cinco momentos; a ficha avança uma etapa por rolagem) -->
<section id="operacao" data-screen-label="06 Operação conectada" style="position:relative;background:#05080A;color:#FFFFFF;scroll-margin-top:64px;">
  <div ref="{{ opRef }}" class="c3-op-trilho" data-preso="{{ opPreso }}">
  <div class="c3-op-fixo">
  <div style="max-width:1320px;margin:0 auto;padding:0 clamp(20px,4vw,48px);">
    <div class="c3-op-grade">
      <div class="c3-op-esq">
        <div data-rv>
          <p class="c3-rotulo-secao" style="margin:0 0 14px;font-size:12px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#22D3EE;">Operação conectada</p>
          <h2 style="margin:0;font-family:Orbitron,sans-serif;font-weight:800;font-size:clamp(28px,3.6vw,44px);line-height:1.08;letter-spacing:-0.01em;text-wrap:balance;">Do primeiro contato ao resultado, tudo no mesmo lugar.</h2>
        </div>
        <ol class="c3-op-passos" data-rv>
          <sc-for list="{{ opSteps }}" as="s" hint-placeholder-count="5">
            <li class="c3-op-passo" data-on="{{ s.on }}" aria-current="{{ s.cur }}">{{ s.n }}. {{ s.t }}</li>
          </sc-for>
        </ol>
        <p class="c3-op-dica" aria-hidden="true">Ao rolar, a ficha ao lado avança uma etapa por vez.</p>
      </div>
      <div class="c3-op-painel" data-rv>
        <p class="c3-sr">Exemplo ilustrativo: Marina, cliente fictícia da Norte Climatização, empresa fictícia. Clicou no anúncio do Google, viu a página de instalação no site, pediu orçamento pelo WhatsApp, recebeu a proposta e o serviço entrou no resultado do mês. No quadro de oportunidades, a ficha dela passa de Novo contato para Proposta e depois para Fechado.</p>
        <div class="c3-op-ficha" aria-hidden="true">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="width:44px;height:44px;flex:none;border-radius:50%;background:#1A2126;display:flex;align-items:center;justify-content:center;font-weight:700;">M</span>
            <span style="display:flex;flex-direction:column;min-width:0;"><b style="font-size:15px;">Marina</b><span style="font-size:13px;color:#A3AAB1;">Instalação de ar-condicionado</span></span>
          </div>
          <ol class="c3-op-linha">
            <sc-for list="{{ opRec }}" as="r" hint-placeholder-count="5">
              <li data-st="{{ r.st }}"><span>{{ r.k }}</span><span>{{ r.v }}</span></li>
            </sc-for>
          </ol>
          <span style="margin-top:auto;font-size:11.5px;color:#7F8B97;">Exemplo ilustrativo com cliente fictícia da Norte Climatização, empresa fictícia.</span>
        </div>
        <div class="c3-op-quadro" aria-hidden="true">
          <div style="display:flex;justify-content:space-between;gap:12px;font-size:13px;"><b>Oportunidades</b><span style="color:#8B929A;">Exemplo ilustrativo</span></div>
          <div class="c3-op-cols">
            <sc-for list="{{ opCols }}" as="c" hint-placeholder-count="3">
              <div class="c3-op-col"><span data-on="{{ c.on }}">{{ c.t }}</span>
                <sc-for list="{{ c.cards }}" as="k" hint-placeholder-count="2"><span class="c3-op-card" data-m="{{ k.m }}">{{ k.t }}</span></sc-for>
              </div>
            </sc-for>
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
  </div>
  <div style="max-width:1320px;margin:0 auto;padding:0 clamp(20px,4vw,48px) clamp(52px,6vw,84px);">
    <!-- 07 MERCADO -->
    <div id="mercado" ref="{{ statsRef }}" data-screen-label="07 Dados do mercado" class="c3-op-mercado">
      <p data-rv style="margin:0;font-size:15px;line-height:1.5;color:#B4BAC1;text-wrap:pretty;">As ferramentas já chegaram às empresas brasileiras. Conectá-las é o que ainda falta.</p>
      <sc-for list="{{ stats }}" as="st" hint-placeholder-count="0">
        <div data-rv style="display:flex;flex-direction:column;gap:6px;min-width:0;">
          <span style="font-family:Orbitron,sans-serif;font-weight:800;font-size:clamp(34px,3.2vw,44px);line-height:1;color:#22D3EE;"><span ref="{{ st.ref }}" style="display:inline-block;min-width:1.3em;text-align:right;font-variant-numeric:tabular-nums;">{{ st.init }}</span>%</span>
          <span style="font-size:14px;line-height:1.4;color:#C8CDD2;text-wrap:pretty;">{{ st.t }}</span>
        </div>
      </sc-for>
    </div>
    <p style="margin:16px 0 0;font-size:12px;line-height:1.5;color:#7F8B97;">Fonte: TIC Empresas 2025, Cetic.br/NIC.br. Empresas brasileiras com 10 ou mais pessoas ocupadas. Fluxo ilustrativo: as integrações são definidas em cada projeto.</p>
  </div>
</section>
'''

# ---------------- SEGMENTOS B ----------------
def tela(cls, corpo, legenda):
    return f'''          <figure class="c3-sg-tela">
            <div class="c3-sg-mock {cls}" aria-hidden="true">
{corpo}
            </div>
            <figcaption>{legenda}</figcaption>
          </figure>'''

def chat(linhas, selo):
    out = ['              <b>WhatsApp</b>']
    for lado, t in linhas:
        out.append(f'              <span class="c3-sg-b{lado}">{t}</span>')
    out.append(f'              <span class="c3-sg-selo">{selo}</span>')
    return '\n'.join(out)

def ficha(ini, nome, sub, linhas):
    out = [f'              <span style="display:flex;align-items:center;gap:10px;"><span class="c3-sg-av">{ini}</span><span style="display:flex;flex-direction:column;"><b>{nome}</b><span style="color:#8B929A;font-size:11px;">{sub}</span></span></span>']
    for l in linhas:
        out.append(f'              <span class="c3-sg-row">{l}</span>')
    return '\n'.join(out)

SEG = [
  dict(dia='Um dia na clínica', marca='Clínica Viva', nota='clínica fictícia', telas=[
    tela('c3-sg-claro', '''              <b class="c3-sg-marca">Clínica Viva</b>
              <b class="c3-sg-h">Agende sua consulta online.</b>
              <span class="c3-sg-g3"><span>Qua</span><span data-on>Qui</span><span>Sex</span></span>
              <span class="c3-sg-g2"><span>10h</span><span data-on>14h</span></span>
              <span class="c3-sg-btn">Confirmar horário</span>''', 'Agendamento online com lembretes'),
    tela('c3-sg-chat', chat([('r', 'Lembrete: sua consulta é amanhã às 14h. Confirma?'), ('l', 'Confirmo!')], 'Consulta confirmada'), 'Confirmação por mensagem'),
    tela('c3-sg-escuro', ficha('J', 'João', 'Paciente fictício', ['Última consulta · avaliação', 'Próxima · quinta, 14h', 'Observações registradas']), 'Cadastro e histórico de pacientes'),
  ]),
  dict(dia='Um dia na imobiliária', marca='Prisma Imóveis', nota='imobiliária fictícia', telas=[
    tela('c3-sg-claro', '''              <b class="c3-sg-marca">Prisma Imóveis</b>
              <b class="c3-sg-h">Encontre seu imóvel.</b>
              <span class="c3-sg-g3"><span data-on>Apto</span><span>Casa</span><span>2 quartos</span></span>
              <span class="c3-sg-im"><i></i><span><b>Apartamento no centro</b><br>2 quartos · varanda</span></span>
              <span class="c3-sg-im"><i></i><span><b>Casa com quintal</b><br>3 quartos · garagem</span></span>''', 'Vitrine de imóveis com filtros'),
    tela('c3-sg-chat', chat([('l', 'Quero visitar o apartamento do centro.'), ('r', 'Sábado às 10h está livre. Posso confirmar?'), ('l', 'Pode sim!')], 'Visita agendada'), 'Agendamento de visita'),
    tela('c3-sg-escuro', ficha('R', 'Rafael', 'Interessado fictício', ['Procura · apartamento, 2 quartos', 'Origem · site', 'Visita · sábado, 10h']), 'Ficha do interessado'),
  ]),
  dict(dia='Um dia no comércio', marca='Trama Moda', nota='loja fictícia', telas=[
    tela('c3-sg-claro', '''              <b class="c3-sg-marca">Trama Moda</b>
              <b class="c3-sg-h">Escolha e peça pelo WhatsApp.</b>
              <span class="c3-sg-prod"><span><i></i>Camisa de linho</span><span><i></i>Vestido midi</span><span><i></i>Calça reta</span><span><i></i>Bolsa de palha</span></span>
              <span class="c3-sg-btn">Fazer pedido</span>''', 'Catálogo com pedido'),
    tela('c3-sg-chat', chat([('l', 'Pedido: 1 camisa de linho (M) e 1 bolsa de palha.'), ('r', 'Recebido! Separamos hoje e enviamos o link de pagamento.')], 'Pedido registrado'), 'Pedido pelo WhatsApp'),
    tela('c3-sg-escuro', '''              <b>Pedidos de hoje</b>
              <span class="c3-sg-row c3-sg-st"><span>Pedido 1042</span><i data-on>Novo</i></span>
              <span class="c3-sg-row c3-sg-st"><span>Pedido 1041</span><i>Em separação</i></span>
              <span class="c3-sg-row c3-sg-st"><span>Pedido 1040</span><i>Enviado</i></span>''', 'Painel de pedidos'),
  ]),
  dict(dia='Um dia no prestador de serviços', marca='Norte Climatização', nota='empresa fictícia', telas=[
    tela('c3-sg-claro', '''              <b class="c3-sg-marca">Norte Climatização</b>
              <b class="c3-sg-h">Peça seu orçamento.</b>
              <span class="c3-sg-campo"><i>Serviço</i>Instalação de split</span>
              <span class="c3-sg-campo"><i>Bairro</i>Centro</span>
              <span class="c3-sg-btn">Enviar pedido</span>''', 'Orçamento online'),
    tela('c3-sg-escuro', '''              <b>Agenda da equipe · quinta</b>
              <span class="c3-sg-row c3-sg-st"><span>09h · Equipe 1</span><i>Instalação</i></span>
              <span class="c3-sg-row c3-sg-st"><span>14h · Equipe 2</span><i>Manutenção</i></span>
              <span class="c3-sg-row c3-sg-st"><span>16h · Equipe 1</span><i data-on>Orçamento</i></span>''', 'Agenda da equipe'),
    tela('c3-sg-escuro', '''              <b>Ordem de serviço</b>
              <span class="c3-sg-row">Instalação de split · Marina</span>
              <span class="c3-sg-row c3-sg-ok">Materiais separados</span>
              <span class="c3-sg-row c3-sg-ok">Serviço concluído</span>
              <span class="c3-sg-row">Assinatura do cliente</span>''', 'Ordem de serviço'),
  ]),
]

def painel(i, s):
    telas = '\n'.join(s['telas'])
    return f'''        <div class="c3-sg-dia" style="display:{{{{ segD{i} }}}};">
          <div class="c3-sg-telas">
{telas}
          </div>
          <p class="c3-sg-nota">Exemplo ilustrativo com {s['nota']} ({s['marca']}).</p>
        </div>'''

SG = '''<!-- 08 SEGMENTOS (R2 · B, prancha 07: lista tipográfica em abas e "um dia na/no ..." com três telas por segmento) -->
<section id="segmentos" data-screen-label="08 Segmentos" style="background:#FFFFFF;color:#0A0A0A;padding:clamp(52px,6vw,96px) 0;scroll-margin-top:64px;">
  <div class="c3-sg" style="max-width:1320px;margin:0 auto;padding:0 clamp(20px,4vw,48px);">
    <div class="c3-sg-esq">
      <div>
        <p class="c3-rotulo-secao" style="margin:0 0 14px;font-size:12px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#0E7490;">Segmentos</p>
        <h2 style="margin:0;font-family:Orbitron,sans-serif;font-weight:800;font-size:clamp(28px,3.6vw,44px);line-height:1.08;letter-spacing:-0.01em;text-wrap:balance;">Soluções sob medida para o seu negócio.</h2>
      </div>
      <div class="c3-sg-lista" role="tablist" aria-label="Segmentos" aria-orientation="{{ segOri }}" onKeyDown="{{ segKey }}">
        <sc-for list="{{ segments }}" as="sg" hint-placeholder-count="4">
          <button role="tab" id="{{ sg.id }}" aria-controls="seg-painel" aria-selected="{{ sg.sel }}" tabindex="{{ sg.ti }}" onClick="{{ sg.onClick }}" class="c3-sg-tab"><span>{{ sg.n }}</span>{{ sg.title }}</button>
        </sc-for>
      </div>
      <button class="c3-sg-outro c3-controle" onClick="{{ segOther }}">Seu segmento não está aqui? Fale com a CLARA <span aria-hidden="true">→</span></button>
    </div>
    <div id="seg-painel" role="tabpanel" aria-labelledby="{{ segTabId }}" class="c3-sg-painel">
      <div class="c3-sg-topo">
        <div style="display:flex;flex-direction:column;gap:8px;max-width:460px;min-width:0;">
          <h3 style="margin:0;font-size:13px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#22D3EE;">{{ segDia }}</h3>
          <p style="margin:0;font-size:17px;line-height:1.5;color:#D6DADE;text-wrap:pretty;">{{ seg.intro }}</p>
        </div>
        <button class="c3-fundo-branco c3-controle c3-sg-cta" onClick="{{ seg.onCta }}" style-hover="background:#22D3EE;color:#02131A;">{{ seg.cta }} <span aria-hidden="true">→</span></button>
      </div>
''' + '\n'.join(painel(i, s) for i, s in enumerate(SEG)) + '''
      <p class="c3-so-cel" aria-hidden="true" style="margin:0;font-size:13px;color:#8B929A;">Deslize para ver as três telas →</p>
    </div>
  </div>
</section>
'''

s = open(P, encoding='utf-8').read()
a = s.index('<!-- 06 OPERAÇÃO CONECTADA -->'); b = s.index('<!-- 08 SEGMENTOS -->')
c = s.index('<!-- 11 DIAGNÓSTICO -->')
old_op, old_sg = s[a:b], s[b:c]
s = s[:a] + OP + '\n' + SG + '\n' + s[c:]
open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('operação', old_op.count('\n'), '->', OP.count('\n'), '| segmentos', old_sg.count('\n'), '->', SG.count('\n'))
