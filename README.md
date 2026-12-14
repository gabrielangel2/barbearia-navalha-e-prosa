# Navalha & Prosa Barbearia

Site responsivo para uma barbearia fictícia de Betim/MG, feito como projeto de portfólio.

![Captura de tela do site](assets/screenshot.png)

🔗 **Acesse o site:** https://gabrielangel2.github.io/barbearia-navalha-e-prosa/

## Problema resolvido

Muitas barbearias de bairro dependem só do Instagram e de mensagens soltas no WhatsApp.
O cliente não encontra preços e horários com facilidade, e o agendamento vira uma troca longa de mensagens.
Este site reúne serviços, preços, localização e depoimentos numa página só, e cada serviço
tem um botão que abre o WhatsApp com a mensagem de agendamento já escrita.

## Funcionalidades

- Layout responsivo (mobile-first)
- Lista de serviços gerada com JavaScript a partir de um array
- Botões de agendamento com mensagem pronta no WhatsApp
- Menu hambúrguer no celular e rolagem suave
- Mapa incorporado e seção de depoimentos
- Aviso "Aberto agora / Fechado agora", calculado no fuso de Betim
- Botão flutuante do WhatsApp e ano do rodapé automático

## Tecnologias

- HTML5 semântico
- CSS3 (Flexbox, Grid, variáveis CSS, media queries)
- JavaScript (manipulação do DOM)
- GitHub Pages

## Decisões técnicas

- **Mobile-first:** o CSS base é o do celular; uma `@media (min-width: 768px)` acrescenta o layout de telas maiores.
- **Serviços num array:** mudar preço ou incluir serviço é editar um objeto no `main.js`, sem tocar no HTML.
- **`textContent` em vez de `innerHTML`:** os cards são criados com `createElement`, o que evita injeção de HTML se os dados um dia vierem de fora.
- **`encodeURIComponent`:** a mensagem do WhatsApp vai codificada na URL, então acentos e o `+` de "Corte + barba" chegam certos.
- **Acessibilidade:** `aria-expanded` no menu, link "pular para o conteúdo", foco visível e `title` no mapa.

## Como rodar localmente

1. Clone o repositório: `git clone https://github.com/gabrielangel2/barbearia-navalha-e-prosa.git`
2. Abra o `index.html` no navegador (ou use a extensão Live Server do VS Code).

## Testes

Com o Node instalado: `node js/main.test.js`

## Observações

O negócio, os preços, o telefone, o endereço e os depoimentos são fictícios.
O número do WhatsApp usa o DDD 00, que não existe: o botão monta o link certo, mas o WhatsApp avisa que o número é inválido.
Imagens: fotos de [Nathon Oski](https://unsplash.com/photos/EW_rqoSdDes) (topo) e [Michael DeMoya](https://unsplash.com/photos/Q82AM6BWBPM) (seção Sobre), no Unsplash.

## Autor

Gabriel Ribeiro · [LinkedIn] · [GitHub](https://github.com/gabrielangel2)
