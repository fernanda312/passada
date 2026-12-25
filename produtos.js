function fmt(v){return v.toLocaleString('pt-MZ').replace(/,/g,'.')+' MT';}
const U=window.IMG||{};
function P(id,nome,cat,preco,img,img2,cor,desc){return{id,nome,cat,preco,img,img2,cor,desc,specs:['Couro integral curtido vegetal','Construção Goodyear welted, ressolável','Sola de borracha aderente','Forro em couro respirável','Tamanhos EU 40 a 46','Feito à mão, par a par']};}
const PRODUTOS=[
P('serra','Bota Serra Impermeável','botas',28999,U.aspen,U.conG,'Castanho escuro impermeável','Bota derby de cano alto com pala em V e costura apron. Couro impermeável para chuva e estrada, sem perder a linha clássica.'),
P('cavalo','Bota Cavalo Jodhpur','botas',27499,U.hick,U.islay,'Grão castanho escuro','Jodhpur de herança equestre com fivela lateral. Silhueta limpa que atravessa o fato e o fim de semana.'),
P('rio','Mocassim Rio Penny','mocassins',18999,U.boston,U.loaf,'Camurça preta rough-out','O penny loafer essencial: camurça preta, sola fina e presença discreta para todos os dias.'),
P('duna','Bota Duna Taupe','botas',25999,U.vail,U.chuk,'Camurça taupe','Bota derby de trabalho refinada, em camurça taupe com biqueira apron costurada à mão.'),
P('monte','Bota Monte Camurça','botas',26999,U.conR,U.dboot,'Camurça castanha rough-out','Cano alto, biqueira reta e sola de borracha com storm welt contra a água. A bota de campo definitiva.'),
P('ilha','Bota Ilha Brogue','botas',27999,U.islay,U.hick,'Grão castanho escuro','Brogue completo de cano alto, ganchos rápidos e perfuração generosa. Um ícone que resiste ao tempo.'),
P('cidade','Chelsea Cidade','botas',24999,U.chel,U.cboot,'Camurça castanha rough-out','Chelsea clássica em camurça resistente à água, elásticos firmes e sola aderente.'),
P('monte-grao','Bota Monte Grão','botas',26999,U.conG,U.aspen,'Grão castanho escuro','A mesma Monte em couro grão escuro, para quem prefere brilho contido e couro que envelhece bem.'),
P('harvard','Mocassim Harvard Camurça','mocassins',18499,U.loaf,U.boston,'Camurça castanha','Mocassim penny em camurça castanha macia, sola de couro flexível e acabamento queimado à mão.'),
P('alex','Oxford Alex','oxford',22999,U.oxf,U.monk,'Couro castanho polido','Oxford de atacadores fechados em couro polido à mão. O sapato de cerimónia e de reunião importante.'),
P('lago','Derby Lago Grão','derby',21999,U.derb,U.oxf,'Grão castanho escuro','Derby de grão escuro com sola de borracha: formal sem rigidez, confortável desde o primeiro dia.'),
P('campo','Bota Campo Derby','botas',25499,U.dboot,U.conR,'Couro castanho','Bota derby de campo com sola reforçada e couro espesso que aguenta anos de uso.'),
P('chelsea-cera','Chelsea Cera','botas',24499,U.cboot,U.chel,'Couro encerado castanho','Chelsea em couro encerado que repele a água e ganha pátina com o uso.'),
P('chukka','Chukka Areia','botas',21499,U.chuk,U.vail,'Camurça castanha invertida','Chukka de dois ilhós em camurça macia, leve e fácil de calçar em qualquer estação.'),
P('monge','Monge Fivela Dupla','derby',23499,U.monk,U.derb,'Camurça carvalho escuro','Monk strap de fivela em camurça carvalho: carácter sem atacadores.'),
P('oficina','Edição Oficina Limitada','oxford',29999,U.dboot,U.cboot,'Couro selecionado da oficina','Edição limitada numerada, cortada e montada à mão na oficina. Cada par leva a assinatura do artesão.')];
