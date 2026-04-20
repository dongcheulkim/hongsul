const W = 'https://upload.wikimedia.org/wikipedia/commons';

// 카테고리별 대표 이미지
export const categoryImages: Record<string, string> = {
  soju: `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,
  beer: `${W}/thumb/9/96/Heineken_Bottle.jpg/500px-Heineken_Bottle.jpg`,
  spirits: `${W}/thumb/8/8a/Hendrick%27s_Gin_1l.jpg/500px-Hendrick%27s_Gin_1l.jpg`,
  wine: `${W}/thumb/8/88/Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg/500px-Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg`,
  whiskey: `${W}/thumb/f/fe/Macallan_whisky%2C_12-15-18_years.jpg/500px-Macallan_whisky%2C_12-15-18_years.jpg`,
  cocktail: `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
};

// 개별 술 이미지 (전부 Wikimedia Commons CC 라이선스)
export const drinkImages: Record<string, string> = {
  // ── 소주 ──
  '1': `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,
  '2': `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,
  '3': `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,
  '4': `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,
  '5': `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,
  '6': `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,
  '7': `${W}/thumb/4/40/Soju_in_korean_restaurant.JPG/500px-Soju_in_korean_restaurant.JPG`,

  // ── 맥주 ──
  '10': `${W}/thumb/d/d1/Guinness_Extra_Stout_and_Guinness_Draught.jpg/500px-Guinness_Extra_Stout_and_Guinness_Draught.jpg`,
  '11': `${W}/thumb/9/96/Heineken_Bottle.jpg/500px-Heineken_Bottle.jpg`,
  '12': `${W}/thumb/0/04/Corona_Extra_beer_bottle_%282019%29.png/500px-Corona_Extra_beer_bottle_%282019%29.png`,
  '13': `${W}/thumb/a/ad/Hoegaarden_bottle.JPG/500px-Hoegaarden_bottle.JPG`,
  '14': `${W}/thumb/6/6a/Asahi_SUPER_DRY_20110111.jpg/500px-Asahi_SUPER_DRY_20110111.jpg`,
  '15': `${W}/thumb/a/a2/Stella_Artois_bottle.jpg/500px-Stella_Artois_bottle.jpg`,
  '16': `${W}/thumb/9/96/Heineken_Bottle.jpg/500px-Heineken_Bottle.jpg`,
  '17': `${W}/thumb/5/59/A_Bottle_of_Sapporo_Beer.jpg/500px-A_Bottle_of_Sapporo_Beer.jpg`,
  '18': `${W}/thumb/9/96/Heineken_Bottle.jpg/500px-Heineken_Bottle.jpg`,
  '19': `${W}/thumb/a/a9/Budweiser_bottle.jpg/500px-Budweiser_bottle.jpg`,
  '20': `${W}/thumb/0/0f/Bottle_and_glas_of_Chinese_Tsingtao_beer.jpg/500px-Bottle_and_glas_of_Chinese_Tsingtao_beer.jpg`,

  // ── 위스키 ──
  '30': `${W}/thumb/f/fe/Macallan_whisky%2C_12-15-18_years.jpg/500px-Macallan_whisky%2C_12-15-18_years.jpg`,
  '31': `${W}/thumb/7/7a/Single_Malt_Scotch_Whiskies.jpg/500px-Single_Malt_Scotch_Whiskies.jpg`,
  '32': `${W}/thumb/7/7a/Single_Malt_Scotch_Whiskies.jpg/500px-Single_Malt_Scotch_Whiskies.jpg`,
  '33': `${W}/thumb/7/7a/Single_Malt_Scotch_Whiskies.jpg/500px-Single_Malt_Scotch_Whiskies.jpg`,
  '34': `${W}/thumb/b/b7/Maker%27s_Mark.jpg/500px-Maker%27s_Mark.jpg`,
  '35': `${W}/thumb/4/46/Jack_daniels_bottle.jpg/500px-Jack_daniels_bottle.jpg`,
  '36': `${W}/thumb/2/21/Johnnie_Walker_Black_Label.jpg/500px-Johnnie_Walker_Black_Label.jpg`,
  '37': `${W}/thumb/d/de/Laphroaig_10_year_old_whisky.jpg/500px-Laphroaig_10_year_old_whisky.jpg`,
  '38': `${W}/thumb/7/7a/Single_Malt_Scotch_Whiskies.jpg/500px-Single_Malt_Scotch_Whiskies.jpg`,
  '39': `${W}/thumb/d/d9/Buffalo_Trace_bourbon_whiskey.jpg/500px-Buffalo_Trace_bourbon_whiskey.jpg`,
  '40': `${W}/thumb/7/7a/Single_Malt_Scotch_Whiskies.jpg/500px-Single_Malt_Scotch_Whiskies.jpg`,

  // ── 와인 ──
  '50': `${W}/thumb/8/88/Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg/500px-Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg`,
  '51': `${W}/thumb/7/7e/Wine_bottle_and_glass_on_patio.jpg/500px-Wine_bottle_and_glass_on_patio.jpg`,
  '52': `${W}/thumb/8/88/Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg/500px-Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg`,
  '53': `${W}/thumb/7/7e/Wine_bottle_and_glass_on_patio.jpg/500px-Wine_bottle_and_glass_on_patio.jpg`,
  '54': `${W}/thumb/8/88/Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg/500px-Glass_of_Red_Wine_with_a_bottle_of_Red_Wine_-_Evan_Swigart.jpg`,
  '55': `${W}/thumb/0/0b/St._Magdalener_Classico_Bottle_Glass_Wine_Tasting_Maretsch.jpg/500px-St._Magdalener_Classico_Bottle_Glass_Wine_Tasting_Maretsch.jpg`,
  '56': `${W}/thumb/7/7e/Wine_bottle_and_glass_on_patio.jpg/500px-Wine_bottle_and_glass_on_patio.jpg`,
  '57': `${W}/thumb/0/0b/St._Magdalener_Classico_Bottle_Glass_Wine_Tasting_Maretsch.jpg/500px-St._Magdalener_Classico_Bottle_Glass_Wine_Tasting_Maretsch.jpg`,
  '58': `${W}/thumb/7/7e/Wine_bottle_and_glass_on_patio.jpg/500px-Wine_bottle_and_glass_on_patio.jpg`,
  '59': `${W}/thumb/0/0b/St._Magdalener_Classico_Bottle_Glass_Wine_Tasting_Maretsch.jpg/500px-St._Magdalener_Classico_Bottle_Glass_Wine_Tasting_Maretsch.jpg`,

  // ── 증류주 ──
  '70': `${W}/thumb/8/8a/Hendrick%27s_Gin_1l.jpg/500px-Hendrick%27s_Gin_1l.jpg`,
  '71': `${W}/thumb/e/ef/Grey_Goose_Vodka_IMG_3297.JPG/500px-Grey_Goose_Vodka_IMG_3297.JPG`,
  '72': `${W}/thumb/2/20/Absolut_Vodka_01.jpg/500px-Absolut_Vodka_01.jpg`,
  '73': `${W}/thumb/0/07/Bacardi_rum_bottle.jpg/500px-Bacardi_rum_bottle.jpg`,
  '74': `${W}/thumb/2/20/Absolut_Vodka_01.jpg/500px-Absolut_Vodka_01.jpg`,
  '75': `${W}/thumb/2/20/Absolut_Vodka_01.jpg/500px-Absolut_Vodka_01.jpg`,
  '76': `${W}/thumb/8/8a/Hendrick%27s_Gin_1l.jpg/500px-Hendrick%27s_Gin_1l.jpg`,
  '77': `${W}/thumb/0/07/Bacardi_rum_bottle.jpg/500px-Bacardi_rum_bottle.jpg`,
  '78': `${W}/thumb/f/f1/Jagermeister_1l_bottle.jpg/500px-Jagermeister_1l_bottle.jpg`,
  '79': `${W}/thumb/c/cb/Remy_Martin_VSOP.jpg/500px-Remy_Martin_VSOP.jpg`,
  '80': `${W}/thumb/8/86/Bottle_of_Campari_%28United_States%29.jpg/500px-Bottle_of_Campari_%28United_States%29.jpg`,

  // ── 칵테일 ──
  '90': `${W}/thumb/4/43/Rum%2C_Manhattan%2C_Tequila_Old_Fashioned_%281%29.jpg/500px-Rum%2C_Manhattan%2C_Tequila_Old_Fashioned_%281%29.jpg`,
  '91': `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
  '92': `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
  '93': `${W}/thumb/c/c9/Margarita_with_lime_in_a_margarita_glass_-_Evan_Swigart.jpg/500px-Margarita_with_lime_in_a_margarita_glass_-_Evan_Swigart.jpg`,
  '94': `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
  '95': `${W}/thumb/8/8a/Hendrick%27s_Gin_1l.jpg/500px-Hendrick%27s_Gin_1l.jpg`,
  '96': `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
  '97': `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
  '98': `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
  '99': `${W}/thumb/c/c6/Negroni_served_in_Vancouver_BC.jpg/500px-Negroni_served_in_Vancouver_BC.jpg`,
};

export const heroImage = 'https://images.unsplash.com/photo-1470338745628-171cf53de3a8';
