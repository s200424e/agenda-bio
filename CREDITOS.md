# Agenda na bio · créditos e pendências

Modelo de página de agendamento para profissional autônoma (manicure, lash, sobrancelha, cabelo, estética…), para pôr no link da bio do Instagram.
Dois perfis de exemplo, **fictícios**: Camila Rocha (manicure, `?p=unhas`) e Bia Lacerda (cílios, `?p=cilios`).

## Fotos

Todas do **Pexels** (uso livre, inclusive comercial, sem obrigação de crédito; não pode vender a foto sem alteração nem dar a entender que as pessoas recomendam o serviço). Baixadas em 2026-12-02. Originais em `_orig/` (não publicar).

| Arquivo | Autor | Página no Pexels |
| --- | --- | --- |
| `camila-retrato`, `camila-avatar` | Vitor Correia | https://www.pexels.com/photo/smiling-brunette-in-long-dress-27083766/ |
| `bia-retrato`, `bia-avatar` | Alexander Mass | https://www.pexels.com/photo/smiling-makeup-artist-applying-cosmetic-brush-29588101/ |
| `cilios-volume` | Kerim Eveyik | https://www.pexels.com/photo/close-up-of-eyelash-extension-procedure-36930354/ |
| `cilios-escova` | Visen Group | https://www.pexels.com/photo/close-up-of-eyelash-extension-application-with-blue-nails-38194468/ |
| `cilios-aplicacao` | Nataliya Vaitkevich | https://www.pexels.com/photo/close-up-shot-of-a-person-getting-an-eyelash-extensions-5128234/ |
| `cilios-procedimento` | Louix Hunter | https://www.pexels.com/photo/close-up-beauty-treatment-lash-extension-procedure-33637609/ |
| `cilios-close` | Ekaterina Bogdanova | https://www.pexels.com/photo/close-up-of-eyelash-extension-application-process-35013077/ |
| `cilios-lifting` | Nataliya Vaitkevich | https://www.pexels.com/photo/woman-working-on-eyelash-lift-on-patient-5128222/ |
| `cilios-pinca` | Nataliya Vaitkevich | https://www.pexels.com/photo/person-working-on-eyelash-of-a-woman-5128220/ |
| `cilios-cliente` | Gustavo Fring | https://www.pexels.com/photo/a-young-woman-having-eyelash-extensions-7446922/ |
| `unha-lilas` | Diana ✨ | https://www.pexels.com/photo/woman-hand-with-manicure-in-sweater-14753641/ |
| `unha-glitter-rosa`, `unha-vermelha-branca`, `unha-floral`, `unha-rosa-anel` | Salim Da | https://www.pexels.com/@salim-da/ (fotos 34835286, 34871553, 34885842, 34885844) |
| `unha-nude`, `unha-cartela` | cottonbro studio | https://www.pexels.com/photo/close-up-photo-of-person-s-fingers-against-pink-background-4662171/ |
| `unha-pastel` | Michelle Leman | https://www.pexels.com/photo/ethnic-woman-with-pastel-nails-and-hands-together-6774348/ |
| `unha-minimal` | solod_sha | https://www.pexels.com/photo/a-hand-with-manicured-nails-on-white-textile-7664093/ |
| `unha-glitter-vermelho` | Dafny Lima | https://www.pexels.com/photo/professional-manicure-with-glitter-nail-art-39272726/ |
| `espaco-mesa`, `espaco-pedicure` | RDNE Stock project, Gabriel Puyén | (ainda não usadas) |

Nomes, preços, avaliações, depoimentos, horários e WhatsApp: inventados para o modelo.

## Para virar a página de uma profissional de verdade

1. Em `js/dados.js`, deixar só um perfil, trocar tudo e pôr `demo: false` (aí a agenda simulada some e os botões abrem o WhatsApp de verdade).
2. Fotos dela: retrato (4:5, rosto no terço de cima) + avatar quadrado + 6 a 9 trabalhos do Instagram.
3. Horários, folgas, antecedência, domicílio (regiões e taxa) e sinal (chave Pix, percentual).
4. Horários ocupados: planilha do Google publicada como CSV (colunas `data, inicio, fim`) no campo `planilha`. Ela atualiza do celular.
5. Links para stories: `?s=m2` abre a agenda já com o serviço escolhido.

## Limite honesto

Sem servidor, a página não sabe na hora quem marcou pelo WhatsApp. A profissional confirma por lá e bloqueia o horário na planilha. O próximo passo (pago) seria um painel com banco de dados para os horários sumirem sozinhos.

## Perfil real: Ruthi Sousa (@ruthi.nails), `?p=ruthi`

Irmã do usuário. Dados tirados do Instagram público em 2026-12-02: nome, bio ("Especialista no Molde F1", Brasília - DF), WhatsApp 61 99407-0954, destaques (Almond, Quadrada, Bailarina, Stiletto, Banho de gel, Vocês), logo (monograma "Rs" redesenhado em vetor) e foto de perfil.
Fotos em `img/ruthi/`: capa e 12 trabalhos (primeira foto de cada post), capas dos 2 Reels (o toque abre o vídeo no Instagram). Originais dos 36 posts em `_orig/ruthi/`.

**Recebido dela em 2026-12-02** (tabela de valores, protocolo e política, em imagem) e já na página:
- preços de todos os serviços, decorações e extras (reposição por unha, com quantidade; mix de decorações "a combinar");
- Condomínio Privê, Ceilândia Norte; Pix ou dinheiro, cartão com a taxa da maquininha;
- sinal de R$ 30 só na aplicação (cliente nova), abatido no dia; a manutenção não tem sinal;
- protocolo (2h a 2h30, 15 min de tolerância, sem esmalte, sem acompanhantes, cutilagem russa) em "Antes de vir";
- política de agendamento em seção própria e com aceite obrigatório antes de enviar ("Li o protocolo e a política").

**Falta pedir para ela:**
- dias e horários de atendimento (os do dados.js são estimativa: seg a sex 9h-12h e 13h-19h, sáb 9h-15h);
- a chave Pix do sinal (sem ela, a página avisa que a Ruthi manda a chave na confirmação);
- quanto tempo levam o banho de gel, a blindagem e a remoção (estimados em 1h30, 1h30 e 40 min);
- fotos de antes e depois (o bloco já está pronto: campo `antesDepois`);
- uma foto dela em boa resolução (a do perfil tem só 150 px);
- os vídeos, se quiser que toquem na própria página;
- 2 ou 3 depoimentos de clientes (destaque "Vocês").

Quando os horários chegarem: trocar `demo: true` por `demo: false` e tirar o `aviso` do perfil.
