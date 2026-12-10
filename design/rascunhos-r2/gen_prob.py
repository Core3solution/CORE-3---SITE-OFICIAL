# Gera os slides de Problemas (Fase 5) e substitui o conteúdo do data-hs-inner de #problemas em site/index.html
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
import os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'index.html')

CHK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="flex:none;"><path d="M5 12l5 5L20 7"></path></svg>'
LUPA = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="flex:none;"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>'

def res(nome, tag):
    return f'<span class="c3-pb-res"><span>{nome}</span><i>{tag}</i></span>'

CENAS = [
  # 1 Presença
  f'''<span class="c3-pb-busca">{LUPA}<span>sua empresa</span></span>
                <span class="c3-pb-res"><span>Sua empresa</span><i>sem site</i></span>
                <span style="font-size:11.5px;line-height:1.4;color:#7F8B97;margin:-4px 0 2px;">Só nome e telefone, sem fotos nem serviços.</span>
                <span class="c3-pb-res"><span>Concorrente da região</span><i>site profissional</i></span>
                <span style="font-size:11.5px;line-height:1.4;color:#7F8B97;margin-top:-4px;">Serviços, fotos e WhatsApp num clique.</span>''',
  # 2 Clientes: a busca alterna segmentos; com movimento reduzido fica só a primeira
  f'''<span class="c3-pb-busca">{LUPA}<span class="c3-pb-q"><span>dentista perto de mim</span><span>imobiliária perto de mim</span><span>conserto de ar-condicionado perto de mim</span><span>restaurante perto de mim</span></span></span>
                {res('Concorrente A', 'Patrocinado')}
                {res('Concorrente B', 'Patrocinado')}
                {res('Concorrente C', 'Avaliações')}
                <span class="c3-pb-res" style="border-top:1px dashed rgba(255,255,255,0.18);padding-top:10px;color:#9AA6B2;"><span>Sua empresa</span><i style="border:1px solid rgba(255,255,255,0.25);border-radius:999px;padding:2px 8px;">não aparece</i></span>''',
  # 3 Atendimento
  '''<span class="c3-pb-msg"><b>WhatsApp</b><span>Quero um orçamento para sexta.</span><i>sem resposta</i></span>
                <span class="c3-pb-msg"><b>Instagram</b><span>Vocês atendem no sábado?</span><i>sem resposta</i></span>
                <span class="c3-pb-msg"><b>E-mail</b><span>Segue o pedido em anexo.</span><i>esquecida</i></span>
                <span class="c3-pb-msg"><b>Telefone</b><span>Ligação perdida.</span><i>sem retorno</i></span>''',
  # 4 Gestão
  '''<span style="display:flex;flex-wrap:wrap;gap:10px;padding:6px 2px;">
                  <span class="c3-pb-doc" style="transform:rotate(-2.5deg);">vendas_final_v3.xlsx</span>
                  <span class="c3-pb-doc" style="transform:rotate(2deg);">Caderno de pedidos</span>
                  <span class="c3-pb-doc" style="transform:rotate(1.5deg);">Estoque em outra planilha</span>
                  <span class="c3-pb-doc" style="transform:rotate(-2deg);">Contas a pagar no papel</span>
                  <span class="c3-pb-doc" style="transform:rotate(-1deg);">Clientes no celular de alguém</span>
                </span>''',
]

VIS = [
  # 1 site profissional: captura real do site-demo da Vértice (empresa fictícia)
  '''<div style="border-radius:10px 10px 0 0;background:#1A2027;padding:2.2% 2.2% 0;border:1px solid rgba(255,255,255,0.14);border-bottom:0;"><img src="assets/demos/demo-institucional-1440-v1.webp" width="1440" height="900" loading="lazy" decoding="async" alt="" style="display:block;width:100%;height:auto;aspect-ratio:1440/900;border-radius:4px 4px 0 0;background:#E9ECEF;"></div>
                <div style="height:8px;margin:0 -4%;border-radius:0 0 8px 8px;background:linear-gradient(180deg,#8D9399,#3A4046);"></div>
                <span class="c3-pb-ok" style="margin-top:14px;">''' + CHK + '''Pedido de orçamento recebido pelo site</span>''',
  # 2 anúncio -> conversa
  '''<span style="display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:12px;border:1px solid rgba(34,211,238,0.45);background:rgba(255,255,255,0.03);"><span style="display:flex;justify-content:space-between;gap:8px;font-size:11.5px;color:#9AA6B2;"><span style="font-weight:700;color:#FFFFFF;">Sua empresa</span>Patrocinado</span><span style="font-size:13px;line-height:1.4;">Atendimento na sua região. Peça um orçamento.</span><span style="align-self:flex-start;padding:6px 12px;border-radius:999px;background:#22D3EE;color:#02131A;font-size:12px;font-weight:600;">Enviar mensagem</span></span>
                <span style="align-self:center;color:#22D3EE;line-height:1;">↓</span>
                <span style="display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);"><span style="align-self:flex-start;max-width:90%;padding:7px 10px;border-radius:12px 12px 12px 3px;background:#1B232A;font-size:12.5px;line-height:1.4;">Vi seu anúncio. Vocês atendem na minha região?</span><span style="align-self:flex-end;max-width:90%;padding:7px 10px;border-radius:12px 12px 3px 12px;background:#0E7490;color:#FFFFFF;font-size:12.5px;line-height:1.4;">Atendemos! Posso te enviar um orçamento?</span></span>''',
  # 3 atendimento organizado
  '''<span style="display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);"><span style="display:flex;justify-content:space-between;font-size:11.5px;color:#9AA6B2;"><span style="font-weight:700;color:#FFFFFF;">Cliente A</span>WhatsApp</span><span style="align-self:flex-start;max-width:90%;padding:7px 10px;border-radius:12px 12px 12px 3px;background:#1B232A;font-size:12.5px;line-height:1.4;">Quero um orçamento para sexta.</span><span style="align-self:flex-end;max-width:90%;padding:7px 10px;border-radius:12px 12px 3px 12px;background:#0E7490;color:#FFFFFF;font-size:12.5px;line-height:1.4;">Recebido! Envio o orçamento ainda hoje.</span></span>
                <span class="c3-pb-ok">''' + CHK + '''Mensagem registrada no histórico</span>
                <span class="c3-pb-ok">''' + CHK + '''Responsável avisado</span>
                <span class="c3-pb-ok">''' + CHK + '''Retorno agendado para sexta</span>''',
  # 4 painel único
  '''<span style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#9AA6B2;"><span style="font-weight:700;color:#FFFFFF;letter-spacing:0.04em;">Painel da empresa</span>tudo no mesmo lugar</span>
                <span style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                  <span class="c3-pb-mod"><b>Clientes</b><span style="width:72%;"></span></span>
                  <span class="c3-pb-mod"><b>Vendas</b><span style="width:58%;"></span></span>
                  <span class="c3-pb-mod"><b>Estoque</b><span style="width:84%;"></span></span>
                  <span class="c3-pb-mod"><b>Financeiro</b><span style="width:46%;"></span></span>
                </span>
                <span class="c3-pb-ok">''' + CHK + '''Mesmas informações para toda a equipe</span>''',
]

D = [
  dict(hoje='Sua empresa existe, mas na internet quase ninguém a vê.',
       hojeTxt='Quem pesquisa encontra só um nome e um telefone, e escolhe a empresa que passa mais confiança.',
       sol='Um site profissional que apresenta o seu trabalho.',
       solTxt='Criamos sites que mostram sua empresa com clareza, transmitem confiança e facilitam o contato de quem procura seus produtos ou serviços.',
       bens=['Mais visibilidade para apresentar sua empresa.', 'Mais confiança na primeira impressão.', 'Mais facilidade para receber contatos e orçamentos.']),
  dict(hoje='Seu negócio é bom. Mas os clientes não chegam até você.',
       hojeTxt='Quem procura o que você oferece encontra outras empresas primeiro, e o movimento depende de indicação.',
       sol='Campanhas que levam clientes interessados até você.',
       solTxt='Criamos e gerenciamos anúncios no Google e no Instagram para quem já procura o que você oferece, e levamos essas pessoas direto para o seu WhatsApp, site ou loja.',
       bens=['Anúncios para quem procura o seu serviço na sua região.', 'Cada pessoa vai direto para o canal certo.', 'Você acompanha quantos contatos cada campanha trouxe.']),
  dict(hoje='Mensagens chegam de todo lado, e algumas ficam sem resposta.',
       hojeTxt='WhatsApp, Instagram, e-mail e telefone misturados. Pedidos se perdem e o cliente procura outra empresa.',
       sol='Atendimento organizado, sem mensagem esquecida.',
       solTxt='Reunimos os contatos num só fluxo, com histórico e responsáveis, para sua equipe responder rápido e acompanhar cada solicitação.',
       bens=['Histórico de conversas e solicitações.', 'Cadastros e etapas organizados em fluxos digitais.', 'Menos retrabalho e contatos esquecidos.']),
  dict(hoje='Planilhas, cadernos e informações espalhadas.',
       hojeTxt='Vendas num lugar, estoque em outro e o financeiro na cabeça de alguém. Decidir vira palpite.',
       sol='Sua empresa organizada em um só sistema.',
       solTxt='Clientes, vendas, compras, estoque e financeiro no mesmo lugar, para acompanhar o que acontece no seu negócio.',
       bens=['Informações centralizadas.', 'Indicadores mais acessíveis.', 'Mais clareza para tomar decisões.']),
]

SETA = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"></path></svg>'

def slide(i, d):
    lis = '\n'.join(f'                  <li>{CHK}<span>{b}</span></li>' for b in d['bens'])
    return f'''        <div data-hs-slide style="flex:none;width:{{{{ probSlideW }}}};scroll-snap-align:center;display:flex;">
          <div class="c3-pb">
            <p class="c3-pb-rot c3-pb-ext" style="grid-column:1;color:#9AA6B2;">Como sua empresa está hoje</p>
            <p class="c3-pb-rot c3-pb-ext" style="grid-column:3;color:#22D3EE;">Como resolvemos</p>
            <div class="c3-pb-hoje" data-a>
              <p class="c3-pb-rot c3-pb-int" style="color:#9AA6B2;">Como sua empresa está hoje</p>
              <h3 class="c3-pb-t">{d['hoje']}</h3>
              <div class="c3-pb-cena" aria-hidden="true">
                {CENAS[i]}
              </div>
              <p class="c3-pb-txt">{d['hojeTxt']}</p>
            </div>
            <span class="c3-pb-seta" aria-hidden="true">{SETA}</span>
            <div class="c3-pb-sol" data-a>
              <div class="c3-pb-solcol">
                <p class="c3-pb-rot c3-pb-int" style="color:#22D3EE;">Como resolvemos</p>
                <h3 class="c3-pb-t">{d['sol']}</h3>
                <p class="c3-pb-txt" style="color:#D3DAE1;">{d['solTxt']}</p>
                <ul class="c3-pb-lista">
{lis}
                </ul>
              </div>
              <div class="c3-pb-vis" aria-hidden="true">
                {VIS[i]}
                <span style="font-size:11.5px;color:#7F8B97;">Exemplo ilustrativo.</span>
              </div>
              <div class="c3-pb-cta"><button class="c3-fundo-branco" onClick="{{{{ ps{i}.onCta }}}}" style="display:inline-flex;align-items:center;gap:10px;background:#FFFFFF;color:#000000;border:0;border-radius:999px;padding:13px 22px;font-size:15px;font-weight:600;cursor:pointer;text-align:left;" style-hover="background:#22D3EE;color:#02131A;">{{{{ ps{i}.cta }}}} <span aria-hidden="true">→</span></button></div>
            </div>
          </div>
        </div>'''

s = open(P, encoding='utf-8').read()
a = s.index('<section id="problemas"')
inner = s.index('<div data-hs-inner', a)
inner_end = s.index('>', inner) + 1
# fim do inner: as 3 linhas de fechamento antes do <sc-if value="{{ hsArrows }}"> de Problemas
arrows = s.index('<sc-if value="{{ hsArrows }}"', a)
close = s.rindex('      </div>\n      </div>\n    </div>\n    ', inner, arrows)
old = s[inner_end:close]
new = '\n' + '\n'.join(slide(i, d) for i, d in enumerate(D)) + '\n'
s = s[:inner_end] + new + s[close:]
open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('slides antigos:', old.count('data-hs-slide'), 'linhas', old.count('\n'), '-> novas', new.count('\n'))
