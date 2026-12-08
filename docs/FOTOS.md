# Fotos do site

Cada espaço de foto já existe no site. Basta salvar o arquivo com o nome abaixo em `apps/web/public/images/`. Até lá, o espaço mostra um degradê da marca.
Estilo: vida real, natural, luz quente, aspiracional mas crível, pessoas no Reino Unido. Nada com cara de cassino (fichas, roleta, neon, dinheiro empilhado). Sem logotipos de marcas visíveis.
Fontes gratuitas com uso comercial: Unsplash (evite as marcadas "Unsplash+") e Pexels. Registre cada foto em `public/images/CREDITS.md`.

| Arquivo | Onde aparece | O que mostrar | Buscas sugeridas |
|---|---|---|---|
| hero.jpg | Topo da home, atrás do cartão de membro | Amigas/casal num brunch, rua de compras em Londres, luz dourada; pessoas fora do centro | "friends brunch london", "woman shopping street golden hour" |
| savings.jpg | Card "Everyday savings" + topo de Benefits | Compras do dia a dia, sacolas, café | "woman shopping bags high street" |
| giftcards.jpg | Card "Gift cards & cashback" | Presente sendo aberto em casa | "opening gift at home" |
| rewards.jpg | Card "Extraordinary rewards" + topo de Rewards | Viagem de carro, conversível, mar, pôr do sol | "couple road trip coast sunset" |
| prize-car.jpg | Galeria de prêmios: Cars | Carro moderno sem logotipo visível | "modern car driveway" |
| prize-home.jpg | Galeria de prêmios: Homes | Casa moderna clara com jardim | "modern house garden uk" |
| prize-travel.jpg | Galeria de prêmios: Travel | Praia, villa, piscina | "villa pool sea view" |
| prize-experience.jpg | Galeria de prêmios: Experiences | Balão, spa, show, jantar especial | "hot air balloons sunrise" |
| app.jpg | Topo de How it works + página do app | Pessoa sorrindo com o celular (tela não visível) | "woman smiling phone cafe" |
| about.jpg | Topo de About | Amigos/família caminhando, espontâneo | "friends walking park uk" |

Formato: JPG, paisagem, cerca de 2000 px de largura (as do prêmio ficam bem em retrato também).

## Prompts para gerar no ChatGPT

Gere cada imagem separadamente, salve com o nome indicado e coloque em `apps/web/public/images/`. Em `CREDITS.md`, registre como "Gerada por IA (ChatGPT), data".
As imagens de prêmios aparecem com o aviso "Images are for illustration only" no site. Quando um sorteio abrir, ele precisa mostrar o prêmio real.

Estilo comum (já incluído em cada prompt): fotorrealista, editorial, luz natural quente, paleta creme, pêssego, ameixa e um toque de dourado, sem textos, logotipos ou marcas.

```text
hero.jpg (landscape 3:2)
Photorealistic editorial lifestyle photograph of two women friends in their early thirties, one Black British and one white British, laughing together at a sunny pavement café table in a London street on a Saturday morning, coffee cups and a shared pastry on the table, a couple of paper shopping bags at their feet. Subjects placed in the left two-thirds of the frame, softly blurred Georgian shopfronts behind, empty calm space in the lower right corner. Golden-hour natural light, shot on a full-frame camera, 35mm lens, f/2, shallow depth of field, true-to-life skin texture, subtle film grain. Warm palette of cream, blush peach and deep plum with a touch of soft gold in the light. No text, no logos, no readable signs or brand names, no watermark.

savings.jpg (landscape 4:3)
Photorealistic editorial photograph of a smiling South Asian British woman in her late twenties walking along a British high street carrying two plain paper shopping bags, wearing a camel coat and a plum-coloured scarf, candid mid-stride moment, soft afternoon light, shopfronts gently blurred. Full-frame camera, 50mm lens, shallow depth of field, natural skin texture, warm cream and blush tones with deep plum accents. No text, no logos, no readable shop names, no watermark.

giftcards.jpg (landscape 4:3)
Photorealistic close, warm lifestyle photograph in a cosy British living room: an older man in his sixties hands a small gift wrapped in cream paper with a plum ribbon to his delighted adult daughter, both smiling, soft lamp light and window light, knitted throw on the sofa, a cup of tea on the side table. Full-frame camera, 35mm lens, shallow depth of field, natural skin texture, palette of cream, blush peach, deep plum and soft gold. No text, no logos, no brand names, no card numbers, no watermark.

rewards.jpg (landscape 4:3)
Photorealistic cinematic lifestyle photograph of a happy mixed-race couple in their thirties in an open-top car with no visible badges, driving along a winding coastal road in Cornwall at sunset, the woman with her arm raised in the warm wind, sea and cliffs behind, golden light. Shot from slightly behind and to the side, full-frame camera, 35mm lens, natural motion, warm cream, peach and gold tones with deep plum shadows. No text, no number plates, no logos, no brand names, no watermark.

prize-car.jpg (portrait 2:3)
Photorealistic premium automotive photograph of a sleek modern electric SUV in a deep plum metallic paint, parked on the gravel driveway of an elegant British country house at golden hour, three-quarter front view, no badges or emblems, blank number plate area, soft reflections, lush green hedges behind. Full-frame camera, 50mm lens, natural light, editorial quality. No text, no logos, no brand names, no readable number plate, no watermark.

prize-home.jpg (portrait 2:3)
Photorealistic architectural photograph of a bright, modern detached family home in the English countryside, pale brick and large glass windows, a manicured lawn and a warm-lit interior visible through the glass, soft summer evening sky. Full-frame camera, 24mm tilt-shift lens, straight verticals, natural light, warm cream and peach tones with soft gold light. No people, no text, no signs, no logos, no watermark.

prize-travel.jpg (portrait 2:3)
Photorealistic luxury travel photograph of an infinity pool at a whitewashed Mediterranean villa overlooking a turquoise sea, two sun loungers with cream cushions, a straw hat and a glass of sparkling water on a small table, bougainvillea in blush pink, late-afternoon sun. Full-frame camera, 24mm lens, natural light, editorial travel magazine look. No people's faces, no text, no logos, no brand names, no watermark.

prize-experience.jpg (portrait 2:3)
Photorealistic photograph of several hot air balloons floating over rolling English countryside at sunrise, soft mist in the valleys, one balloon in the foreground with warm cream and plum panels and no lettering, golden sunlight. Full-frame camera, 70mm lens, natural light, serene and aspirational. No text, no logos, no brand names on the balloons, no watermark.

app.jpg (landscape 4:3)
Photorealistic candid lifestyle photograph of a cheerful East Asian British woman in her twenties sitting by the window of a bright café, smiling as she looks down at her smartphone held in both hands, the screen facing away from the camera and not visible, a latte on the wooden table, soft daylight. Subject on the left half of the frame. Full-frame camera, 50mm lens, shallow depth of field, natural skin texture, cream, blush peach and deep plum tones. No text, no logos, no readable screen, no watermark.

about.jpg (landscape 4:3)
Photorealistic candid photograph of a diverse group of four friends in their thirties and forties walking and laughing together along a path in a London park in early autumn, warm golden light through the trees, relaxed everyday clothes in cream, camel and plum tones. Shot from the front at a slight distance, full-frame camera, 85mm lens, shallow depth of field, natural skin texture, subtle film grain. No text, no logos, no brand names, no watermark.
```
