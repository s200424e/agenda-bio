# Agenda na bio · créditos e pendências

Página de agendamento da Ruthi Sousa (@ruthi.nails), nail designer, para o link da bio do Instagram. No ar em https://s200424e.github.io/agenda-bio/.

Os dois modelos fictícios (Camila, manicure, e Bia, cílios, com fotos do Pexels) saíram em 2026-12-02. Ficam no primeiro commit do git, se precisar deles para outra cliente.

## Para trocar ou montar outra profissional

1. Em `js/dados.js`, trocar tudo do perfil e pôr `demo: false` (aí a agenda simulada some e os pedidos vão direto para o WhatsApp).
2. Fotos dela: retrato (4:5, rosto no terço de cima) + avatar quadrado + 6 a 9 trabalhos do Instagram.
3. Horários, folgas, antecedência, domicílio (regiões e taxa) e sinal (chave Pix, percentual).
4. Horários ocupados: planilha do Google publicada como CSV (colunas `data, inicio, fim`) no campo `planilha`. Ela atualiza do celular.
5. Links para stories: `?s=m2` abre a agenda já com o serviço escolhido.

## Limite honesto

Sem servidor, a página não sabe na hora quem marcou pelo WhatsApp. A profissional confirma por lá e bloqueia o horário na planilha. O próximo passo (pago) seria um painel com banco de dados para os horários sumirem sozinhos.

## Ruthi Sousa (@ruthi.nails)

Irmã do usuário. Dados tirados do Instagram público em 2026-12-02: nome, bio ("Especialista no Molde F1", Brasília - DF), WhatsApp 61 99407-0954, destaques (Almond, Quadrada, Bailarina, Stiletto, Banho de gel, Vocês), logo (monograma "Rs" redesenhado em vetor) e foto de perfil.
Fotos em `img/ruthi/`: capa e 12 trabalhos (primeira foto de cada post), capas dos 2 Reels (o toque abre o vídeo no Instagram). Originais dos 36 posts em `_orig/ruthi/`.

**Recebido dela em 2026-12-02** (tabela de valores, protocolo e política, em imagem) e já na página:
- preços de todos os serviços, decorações e extras (reposição por unha, com quantidade; mix de decorações "a combinar");
- Condomínio Privê, Ceilândia Norte; Pix ou dinheiro, cartão com a taxa da maquininha;
- sinal de R$ 30 só na aplicação (cliente nova), abatido no dia; a manutenção não tem sinal;
- protocolo (2h a 2h30, 15 min de tolerância, sem esmalte, sem acompanhantes, cutilagem russa) em "Antes de vir";
- política de agendamento em seção própria e com aceite obrigatório antes de enviar ("Li o protocolo e a política").

**Em 2026-12-04** ela pediu o cardápio mais simples e passou os horários:
- 4 serviços principais: aplicação natural (R$ 120), aplicação com decoração (R$ 120 + a decoração), manutenção tradicional (R$ 90; de 31 a 40 dias ou de outra profissional, R$ 100) e manutenção com decoração. Mais banho de gel, blindagem e remoção.
- A decoração e o tempo desde a última manutenção são escolhas no passo 2, com o preço somando sozinho.
- Saíram da lista: reposição de unha e troca de formato (ela cobra na hora).
- Horários: terça a sexta das 8h às 18h30, sábado das 9h às 16h. Domingo e segunda de folga.
- Com os horários reais, a página saiu do modo demonstração (`demo: false`): não há mais agenda simulada e o pedido vai direto para o WhatsApp dela.

**Falta pedir para ela:**
- a chave Pix do sinal (sem ela, a página avisa que a Ruthi manda a chave na confirmação);
- quanto tempo levam o banho de gel, a blindagem e a remoção (estimados em 1h30, 1h30 e 40 min);
- se quer bloquear horários já marcados por uma planilha do Google (campo `planilha`); sem isso, todo horário dentro do expediente aparece livre e ela confirma pelo WhatsApp;
- fotos de antes e depois (o bloco já está pronto: campo `antesDepois`);
- uma foto dela em boa resolução (a do perfil tem só 150 px);
- 2 ou 3 depoimentos de clientes (destaque "Vocês").
