/* =========================================================
   DADOS DO SITE — edite só este arquivo para atualizar o site.
   Para adicionar alguém: copie um bloco { ... }, cole abaixo
   e troque as informações. Não esqueça a vírgula entre blocos.
   ========================================================= */

const GRUPO = {
  sigla: "GECENP",
  repositorio: "GECENP/gecenp.github.io", // usuario/repositorio no GitHub (troque se mudar de conta)
  logo: "folhas.png",        // ícone do topo do site
  logoCompleto: "logo.png",  // logo inteiro, aparece em "Quem somos"
  nomeCompleto: "Grupo de Estudos do Cerrado em Nutrição de Plantas",
  frase: "Pesquisa aplicada ao campo, formando profissionais para a agricultura do Cerrado.",
  instituicao: "Universidade Federal de Mato Grosso do Sul — Câmpus de Chapadão do Sul",
  anoFundacao: 2018,
  email: "contato@exemplo.com",
  instagram: "https://instagram.com/gecenp.ufms",
  whatsapp: "https://wa.me/5567996114511",
  formularioInscricao: "", // cole aqui o link do Google Forms (opcional)
  sobre:
    "O GECENP (Grupo de Estudos do Cerrado em Nutrição de Plantas) reúne professores, pós-graduandos e alunos de graduação da UFMS em Chapadão do Sul. " +
    "Conduzimos experimentos de campo na Fazenda Escola e em parceria com produtores da região, " +
    "sempre com o objetivo de gerar resultados que cheguem à lavoura."
};

/* Linhas de pesquisa. icone: folha | gota | grafico | solo */
const LINHAS = [
  { titulo: "Nutrição de plantas", icone: "folha",
    resumo: "Doses, fontes e épocas de aplicação de nutrientes.",
    texto: "Estudamos a resposta de culturas como soja, milho e algodão à adubação com macro e micronutrientes, buscando recomendações mais eficientes para os solos do Cerrado." },
  { titulo: "Fertilidade do solo", icone: "solo",
    resumo: "Manejo químico e físico do solo.",
    texto: "Avaliamos calagem, gessagem e sistemas de manejo e seus efeitos na fertilidade e na produtividade ao longo das safras." },
  { titulo: "Manejo hídrico", icone: "gota",
    resumo: "Uso da água e resposta ao clima.",
    texto: "Relacionamos dados climáticos e disponibilidade hídrica com o desempenho das culturas em diferentes épocas de semeadura." },
  { titulo: "Estatística experimental", icone: "grafico",
    resumo: "Planejamento e análise de experimentos.",
    texto: "Apoiamos o grupo no delineamento, na condução e na análise estatística dos experimentos, do campo até a publicação." }
];

/* Integrantes. categoria: coordenacao | doutorado | mestrado | graduacao | egresso
   lattes: link completo, ex.: http://lattes.cnpq.br/1234567890123456 (deixe "" se ainda não tiver)
   linkedin: link completo, ex.: https://www.linkedin.com/in/nome-da-pessoa (deixe "" se não tiver)
   foto: nome do arquivo da foto, ex.: "cid-campos.jpg" (deixe "" para mostrar as iniciais)
   destaque: selo opcional no card, ex.: "Desenvolvedor do site"
   hoje: só para egressos — onde a pessoa está agora */
const INTEGRANTES = [
  { nome: "Prof. Dr. Cid Campos", funcao: "Orientador", categoria: "coordenacao", lattes: "http://lattes.cnpq.br/4988246242311444", linkedin: "", foto: "cid-campos.jpg" },

  { nome: "M.Sc. Leticia Monteiro", funcao: "Doutoranda", categoria: "doutorado", lattes: "", linkedin: "", foto: "leticia-monteiro.jpg" },
  { nome: "M.Sc. Frantzdy Luc", funcao: "Doutorando", categoria: "doutorado", lattes: "", linkedin: "", foto: "frantzdy-luc.jpg" },

  { nome: "Eng.ª Agr.ª Josy Martins", funcao: "Mestranda", categoria: "mestrado", lattes: "", linkedin: "", foto: "josy-martins.jpg" },
  { nome: "Eng.ª Agr.ª Maria Luísa", funcao: "Mestranda", categoria: "mestrado", lattes: "", linkedin: "", foto: "maria-luisa.jpg" },

  { nome: "Geovani Cardoso", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "geovani-cardoso.jpg" },
  { nome: "Gilson Neto", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "gilson-neto.jpg" },
  { nome: "Gustavo Casalino", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "gustavo-casalino.jpg" },

  { nome: "Dantes Pereira", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "dantes-pereira.jpg" },

  { nome: "Mário Sérgio", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "mario-sergio.jpg" },
  { nome: "João Henrique", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "joao-henrique.jpg" },
  { nome: "Thiago Malta", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "thiago-malta.jpg" },
  { nome: "João Parra", funcao: "Graduando", categoria: "graduacao", lattes: "", linkedin: "", foto: "joao-parra.jpg" },
  { nome: "Gabriel Canzi", funcao: "Graduando", destaque: "Desenvolvedor do site", categoria: "graduacao", lattes: "", linkedin: "", foto: "gabriel-canzi.jpg" }

  /* Exemplo de egresso (tire as barras e asteriscos para usar):
  , { nome: "Nome", funcao: "Mestre em Agronomia", categoria: "egresso", lattes: "", linkedin: "", foto: "", hoje: "Onde está hoje" } */
];

/* Publicações. tipo: Artigo | Capítulo | Resumo | TCC | Dissertação | Livro. link: DOI ou PDF.
   Lista inicial gerada a partir dos DOIs do Prof. Cid Campos (Crossref), em dez/2026.
   Para adicionar: copie um bloco, cole no topo da lista e troque os dados. */
const PUBLICACOES = [
  { ano: 2026, tipo: "Artigo", titulo: "Applying Liebig’s law of the minimum for variable rate soybean seeding based on CEC-nutrient fertility index",
    autores: "BAIO, F. H. R. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-026-44739-3" },
  { ano: 2026, tipo: "Artigo", titulo: "Biofortification of Soybean Genotypes: A Selection Approach Based On EDXRF, UPLC, and Grain Yield Analyses",
    autores: "SANTANA, D. C. et al.", revista: "International Journal of Plant Production", link: "https://doi.org/10.1007/s42106-026-00470-7" },
  { ano: 2026, tipo: "Artigo", titulo: "Boron toxicity thresholds in field-grown maize fertilized with ulexite incorporated into a clayey Oxisol",
    autores: "DE MELLO PRADO, R. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-026-63181-z" },
  { ano: 2026, tipo: "Artigo", titulo: "Classification of soybean genotypes based on physiological clustering (PCA + k-means) integrated with VIS-NIR hyperspectral data and machine learning models",
    autores: "SANTOS, R. G. D. et al.", revista: "Smart Agricultural Technology", link: "https://doi.org/10.1016/j.atech.2025.101702" },
  { ano: 2026, tipo: "Artigo", titulo: "Critical soil and leaf zinc toxicity thresholds in field-grown maize cultivated on a clayey oxisol",
    autores: "DA SILVA SANTOS, J. V. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-026-75349-8" },
  { ano: 2026, tipo: "Artigo", titulo: "Effect of the Application of Doses of Cattle Manure on CO 2 Emissions, Indicators of Soil Quality, and Maize Yield",
    autores: "BARBOSA, M. D. A. et al.", revista: "Advances in Agriculture", link: "https://doi.org/10.1155/aia/8877658" },
  { ano: 2026, tipo: "Artigo", titulo: "Evaluation of limestone rates and incorporation methods in a Latossol",
    autores: "SOUZA SILVA, W. L. et al.", revista: "Acta Agronómica", link: "https://doi.org/10.15446/acag.v73n4.119450" },
  { ano: 2026, tipo: "Resumo", titulo: "Forage Dry Matter Accumulation and Tiller Population Density of Guineagrass Fertilized with Different Potassium Sources",
    autores: "SILVA, S. T. D. et al.", revista: "Anais do Encontro Técnico-Científico do Pantanal Tech MS", link: "https://doi.org/10.29327/30867487.1641665" },
  { ano: 2026, tipo: "Artigo", titulo: "How do the Physiological and Spectral Behaviors of Eucalyptus Seedlings Respond to Different Water Restriction Conditions?",
    autores: "GAVA, R. et al.", revista: "Forest Science and Technology", link: "https://doi.org/10.1080/21580103.2026.2748192" },
  { ano: 2026, tipo: "Artigo", titulo: "Integrating Multi-Sensor Data Fusion to Map Isohydric Responses and Maize Yield Variability in Tropical Oxisols",
    autores: "BAIO, F. H. R. et al.", revista: "AgriEngineering", link: "https://doi.org/10.3390/agriengineering8040131" },
  { ano: 2026, tipo: "Capítulo", titulo: "Introduction to Plant Mineral Nutrition",
    autores: "MARQUES TEIXEIRA, G. C.; SILVA CAMPOS, C. N.; DE MELLO PRADO, R.", revista: "Nutrient Management in Tropical Crops", link: "https://doi.org/10.1201/9781003502234-1" },
  { ano: 2026, tipo: "Artigo", titulo: "Is There a Relationship Between Secondary Metabolites of Leaves and the Growth of Eucalyptus Species?",
    autores: "DA SILVA CÂNDIDO SERON, A. C. et al.", revista: "Physiologia Plantarum", link: "https://doi.org/10.1111/ppl.70898" },
  { ano: 2026, tipo: "Resumo", titulo: "Massa seca da parte aérea e de raízes de capim Quênia fertilizado com diferentes fontes fosfatadas",
    autores: "PINTO, J. A. R. F. et al.", revista: "Anais do Encontro Técnico-Científico do Pantanal Tech MS", link: "https://doi.org/10.29327/30867487.1641726" },
  { ano: 2026, tipo: "Livro", titulo: "Nutrient Management in Tropical Crops",
    autores: "DE MELLO PRADO, R.; SILVA CAMPOS, C. N.; MARQUES TEIXEIRA, G. C.", revista: "", link: "https://doi.org/10.1201/9781003502234" },
  { ano: 2026, tipo: "Artigo", titulo: "Physiological responses of 10 maize genotypes to controlled and field deficit irrigation from emergence to the male flowering phase",
    autores: "SIERRA CELEDÓN, J. et al.", revista: "Revista Brasileira de Ciências Agrárias", link: "https://doi.org/10.5039/agraria.v21i1a4479" },
  { ano: 2026, tipo: "Artigo", titulo: "Silicon Alleviates Nitrogen Deficiency in Maize Without Additive Effects with Azospirillum brasilense",
    autores: "MEDEIROS, K. G. D. et al.", revista: "Journal of Soil Science and Plant Nutrition", link: "https://doi.org/10.1007/s42729-026-03138-3" },
  { ano: 2026, tipo: "Artigo", titulo: "Silicon and Boron on the C:N:P Homeostasis and Nutrient Use Efficiency in Cotton Flowers to Alleviate Boron Deficiency",
    autores: "COSTA, M. G. et al.", revista: "Journal of Soil Science and Plant Nutrition", link: "https://doi.org/10.1007/s42729-026-03223-7" },
  { ano: 2026, tipo: "Artigo", titulo: "Soil intrinsic penetration (SIP) index: decoupling environmental noise from mechanical resistance to improve soybean yield prediction",
    autores: "BAIO, F. H. R. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-026-75118-7" },
  { ano: 2026, tipo: "Artigo", titulo: "Sorbitol-Stabilized Silicon Formulation Improve Root Traits and Antioxidant Response in Drought-Stressed Soybean",
    autores: "FRANCO, F. S. et al.", revista: "Plants", link: "https://doi.org/10.3390/plants15020197" },
  { ano: 2026, tipo: "Artigo", titulo: "Spray Application Rates, Adjuvants, and Boron Behavior in Soybean: Insights from Physiological Responses and Remote Sensing in Cerrado",
    autores: "BAIO, F. H. R. et al.", revista: "AgriEngineering", link: "https://doi.org/10.3390/agriengineering8050183" },
  { ano: 2025, tipo: "Artigo", titulo: "Applicability of Technological Tools for Digital Agriculture with a Focus on Estimating the Nutritional Status of Plants",
    autores: "SILVA, B. C. D. et al.", revista: "AgriEngineering", link: "https://doi.org/10.3390/agriengineering7050161" },
  { ano: 2025, tipo: "Capítulo", titulo: "Effects of flooding on the amino acid and nitrogen metabolism of plants: A case study on agricultural crops",
    autores: "FERNANDES, T. F. S. et al.", revista: "Amino Acids in Plant Protection", link: "https://doi.org/10.1016/b978-0-443-26793-2.00012-3" },
  { ano: 2025, tipo: "Artigo", titulo: "Foliar nickel fertilization enhances photosynthesis and defines critical leaf levels and optimal rate in maize",
    autores: "GOMES, M. L. M. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-025-31546-5" },
  { ano: 2025, tipo: "Artigo", titulo: "Interplay between irrigation and genotype determines biofortification and flavonoid enrichment in wheat and triticale leaves",
    autores: "SANTANA, D. C. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-025-21675-2" },
  { ano: 2025, tipo: "Capítulo", titulo: "Introduction to Pasture Nutrition and Fertilization",
    autores: "TEIXEIRA, G. C. M. et al.", revista: "Nutrition and fertilization of forage grasses", link: "https://doi.org/10.1007/978-3-031-91903-9_1" },
  { ano: 2025, tipo: "Artigo", titulo: "Predicting Pineapple Quality from Hyperspectral Data of Plant Parts Applied to Machine Learning",
    autores: "ALVES, V. C. D. et al.", revista: "AgriEngineering", link: "https://doi.org/10.3390/agriengineering7060170" },
  { ano: 2025, tipo: "Artigo", titulo: "Relationship Between Hyperspectral Data and Amino Acid Composition in Soybean Genotypes",
    autores: "SERON, A. C. D. S. C. et al.", revista: "AgriEngineering", link: "https://doi.org/10.3390/agriengineering7080265" },
  { ano: 2025, tipo: "Artigo", titulo: "Rethinking Variable Rate Seeding: Why Can Increasing Soybean Population Decrease Yield in Nutrient-Limited Soils?",
    autores: "BAIO, F. H. R. et al.", revista: "Crops", link: "https://doi.org/10.3390/crops5060078" },
  { ano: 2025, tipo: "Artigo", titulo: "The Impact of Co-Inoculation with Bradyrhizobium japonicum and Azospirillum brasilense on Cowpea Symbiosis and Growth",
    autores: "FONTES, L. E. D. M. F. et al.", revista: "Nitrogen", link: "https://doi.org/10.3390/nitrogen6040094" },
  { ano: 2025, tipo: "Artigo", titulo: "Unveiling the Influence of the Antioxidant System in Eucalyptus Seedlings in the Face of Adequate Water Availability",
    autores: "GAVA, R. et al.", revista: "Plants", link: "https://doi.org/10.3390/plants14213405" },
  { ano: 2024, tipo: "Artigo", titulo: "A New Proposal for Soybean Plant Stand: Variation Based on the Law of the Minimum",
    autores: "BAIO, F. H. R. et al.", revista: "Plants", link: "https://doi.org/10.3390/plants13223193" },
  { ano: 2024, tipo: "Artigo", titulo: "A simple method for Eucalyptus species discrimination: FTIR spectroscopy and machine learning",
    autores: "LACERDA, M. et al.", revista: "Results in Chemistry", link: "https://doi.org/10.1016/j.rechem.2023.101233" },
  { ano: 2024, tipo: "Artigo", titulo: "A study on nickel application methods for optimizing soybean growth",
    autores: "RODAK, B. W. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-024-58149-w" },
  { ano: 2024, tipo: "Artigo", titulo: "Assessing the predictive capability of N, P, and B diagnosis in cotton crop",
    autores: "TRASPADINI, E. I. F. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-024-67593-7" },
  { ano: 2024, tipo: "Artigo", titulo: "CO 2 emission and physiological aspects of sugarcane ratoon as interactive functions of nitrogen and silicon applications",
    autores: "XAVIER, M. F. N. et al.", revista: "Journal of Plant Nutrition", link: "https://doi.org/10.1080/01904167.2024.2325956" },
  { ano: 2024, tipo: "Artigo", titulo: "Caffeine Content Prediction in Coffee Beans Using Hyperspectral Reflectance and Machine Learning",
    autores: "SANTANA, D. C. et al.", revista: "AgriEngineering", link: "https://doi.org/10.3390/agriengineering6040255" },
  { ano: 2024, tipo: "Artigo", titulo: "Classification of Soybean Genotypes as to Calcium, Magnesium, and Sulfur Content Using Machine Learning Models and UAV–Multispectral Sensor",
    autores: "SANTANA, D. C. et al.", revista: "AgriEngineering", link: "https://doi.org/10.3390/agriengineering6020090" },
  { ano: 2024, tipo: "Artigo", titulo: "Effect of Water Deficit on Secondary Metabolites and Nutrient Content on Forage Sorghum",
    autores: "CUNHA, T. L. D. O. et al.", revista: "Agronomy", link: "https://doi.org/10.3390/agronomy14092046" },
  { ano: 2024, tipo: "Artigo", titulo: "Impact of boron fertilisation on soybean grain yield as affected by associated physiological factors",
    autores: "FREITAS, I. L. et al.", revista: "New Zealand Journal of Crop and Horticultural Science", link: "https://doi.org/10.1080/01140671.2024.2307872" },
  { ano: 2024, tipo: "Artigo", titulo: "New approach for predicting nitrogen and pigments in maize from hyperspectral data and machine learning models",
    autores: "SILVA, B. C. D. et al.", revista: "Remote Sensing Applications: Society and Environment", link: "https://doi.org/10.1016/j.rsase.2023.101110" },
  { ano: 2024, tipo: "Capítulo", titulo: "Silicon Stimulates Flowering and Improves Crop Quality",
    autores: "DE SOUZA JUNIOR, J. P. et al.", revista: "Sustainable Plant Nutrition in a Changing World", link: "https://doi.org/10.1007/978-3-031-69876-7_15" },
  { ano: 2023, tipo: "Artigo", titulo: "Boron Fertilization Improves the Agronomic Performance of Soybean Genotypes in the Brazilian Cerrado",
    autores: "LIBÓRIO, I. F. et al.", revista: "Agriculture", link: "https://doi.org/10.3390/agriculture14010027" },
  { ano: 2023, tipo: "Artigo", titulo: "Machine Learning in the Classification of Soybean Genotypes for Primary Macronutrients’ Content Using UAV–Multispectral Sensor",
    autores: "SANTANA, D. C. et al.", revista: "Remote Sensing", link: "https://doi.org/10.3390/rs15051457" },
  { ano: 2023, tipo: "Artigo", titulo: "Macro- and Micronutrient Contents and Their Relationship with Growth in Six Eucalyptus Species",
    autores: "DA SILVA, O. A. P. et al.", revista: "Sustainability", link: "https://doi.org/10.3390/su152215771" },
  { ano: 2023, tipo: "Capítulo", titulo: "Silicon Mitigates the Effects of Nitrogen Deficiency in Plants",
    autores: "CAMPOS, C. N. S.; DA SILVA, B. C.", revista: "Benefits of Silicon in the Nutrition of Plants", link: "https://doi.org/10.1007/978-3-031-26673-7_6" },
  { ano: 2023, tipo: "Artigo", titulo: "Silicon modulate the non-enzymatic antioxidant defence system and oxidative stress in a similar way as boron in boron-deficient cotton flowers",
    autores: "SOUZA JUNIOR, J. P. D. et al.", revista: "Plant Physiology and Biochemistry", link: "https://doi.org/10.1016/j.plaphy.2023.02.024" },
  { ano: 2023, tipo: "Artigo", titulo: "Soluble Silicon Source via Foliar Application Improve Plant Physiology and Fruit Quality of Solanum lycopersicum L.",
    autores: "FLORES, R. A. et al.", revista: "Silicon", link: "https://doi.org/10.1007/s12633-023-02806-8" },
  { ano: 2023, tipo: "Artigo", titulo: "The synergistic effects of soil-applied boron and foliar-applied silicon on cotton fiber quality and yield",
    autores: "DA SILVA LIBER LOPES, P. M. et al.", revista: "BMC Plant Biology", link: "https://doi.org/10.1186/s12870-023-04542-y" },
  { ano: 2022, tipo: "Capítulo", titulo: "Nanosilica-mediated plant growth and environmental stress tolerance in plants: mechanisms of action",
    autores: "DE SOUZA JÚNIOR, J. P. et al.", revista: "Silicon and Nano-silicon in Environmental Stress Management and Crop Quality Improvement", link: "https://doi.org/10.1016/b978-0-323-91225-9.00023-6" },
  { ano: 2022, tipo: "Artigo", titulo: "Planting Arrangement and Seedling Type Influence Yield and Quality of Ratoon Sugarcane?",
    autores: "DE SOUZA, F. G. et al.", revista: "Sugar Tech", link: "https://doi.org/10.1007/s12355-021-01086-z" },
  { ano: 2022, tipo: "Artigo", titulo: "Produtividade de grãos da soja em função da aplicação superficial e residual de calcário",
    autores: "DINIZ, J. F. et al.", revista: "Research, Society and Development", link: "https://doi.org/10.33448/rsd-v11i2.25569" },
  { ano: 2022, tipo: "Artigo", titulo: "Silicon foliar spraying in the reproductive stage of cotton plays an equivalent role to boron in increasing yield, and combined boron-silicon application, without polymerization, increases fiber quality",
    autores: "DE SOUZA JÚNIOR, J. P. et al.", revista: "Industrial Crops and Products", link: "https://doi.org/10.1016/j.indcrop.2022.114888" },
  { ano: 2022, tipo: "Capítulo", titulo: "Silicon, Potassium and Nitrogen Accumulation and Biomass in Corn under Hydroponic Conditions",
    autores: "CASTELLANOS GONZÁLEZ, L.; DE MELLO PRADO, R.; NAUDI SILVA CAMPOS, C.", revista: "Maize Genetic Resources - Breeding Strategies and Recent Advances", link: "https://doi.org/10.5772/intechopen.100628" },
  { ano: 2021, tipo: "Artigo", titulo: "Cover crops, lime and gypsum influence on soil physical attributes",
    autores: "OLIVEIRA, M. P. et al.", revista: "Bioscience Journal", link: "https://doi.org/10.14393/bj-v37n0a2021-48248" },
  { ano: 2021, tipo: "Artigo", titulo: "Effects of cultivars and fertilization levels on the quality of brown and polished rice",
    autores: "CORADI, P. C. et al.", revista: "Cereal Chemistry", link: "https://doi.org/10.1002/cche.10476" },
  { ano: 2021, tipo: "Artigo", titulo: "High‐throughput phenotyping of soybean genotypes under base saturation stress conditions",
    autores: "ANDRADE, S. M. et al.", revista: "Journal of Agronomy and Crop Science", link: "https://doi.org/10.1111/jac.12513" },
  { ano: 2021, tipo: "Artigo", titulo: "Macronutrient deficiency in cucumber plants: impacts in nutrition, growth and symptoms",
    autores: "CAMPOS, C. N. S. et al.", revista: "Journal of Plant Nutrition", link: "https://doi.org/10.1080/01904167.2021.1921205" },
  { ano: 2021, tipo: "Artigo", titulo: "Phosphorus Dynamics in Sugarcane Fertilized With Filter Cake and Mineral Phosphate Sources",
    autores: "DE AQUINO VIDAL LACERDA SOARES, A. et al.", revista: "Frontiers in Soil Science", link: "https://doi.org/10.3389/fsoil.2021.719651" },
  { ano: 2021, tipo: "Artigo", titulo: "Response of photomorphogenic tomato mutants to nutrient omissions",
    autores: "BARRETO, R. F. et al.", revista: "Acta Physiologiae Plantarum", link: "https://doi.org/10.1007/s11738-021-03274-6" },
  { ano: 2021, tipo: "Artigo", titulo: "Silicon attenuates abiotic stress caused by ammonium toxicity but not nitrogen deficiency in cotton plants",
    autores: "LEAL, A. J. F. et al.", revista: "Journal of Agronomy and Crop Science", link: "https://doi.org/10.1111/jac.12499" },
  { ano: 2021, tipo: "Artigo", titulo: "Silicon mitigates nutritional stress in quinoa (Chenopodium quinoa Willd.)",
    autores: "SALES, A. C. et al.", revista: "Scientific Reports", link: "https://doi.org/10.1038/s41598-021-94287-1" },
  { ano: 2021, tipo: "Artigo", titulo: "Soybean base saturation stress: Selecting populations for multiple traits using multivariate statistics",
    autores: "PANTALEÃO, A. D. A. et al.", revista: "Journal of Agronomy and Crop Science", link: "https://doi.org/10.1111/jac.12564" },
  { ano: 2021, tipo: "Artigo", titulo: "Variable-rate seeding in soybean according to soil attributes related to grain yield",
    autores: "DA SILVA, E. E. et al.", revista: "Precision Agriculture", link: "https://doi.org/10.1007/s11119-021-09826-7" },
  { ano: 2020, tipo: "Artigo", titulo: "Agronomic performance and water‐use efficiency of F3 soybean populations grown under contrasting base saturation",
    autores: "PATINNI, I. R. G. et al.", revista: "Journal of Agronomy and Crop Science", link: "https://doi.org/10.1111/jac.12413" },
  { ano: 2020, tipo: "Artigo", titulo: "Agronomic performance of cotton and soybean cultivated under different cover crops and lime and gypsum doses",
    autores: "BENART, L. et al.", revista: "Bioscience Journal", link: "https://doi.org/10.14393/bj-v36n2a2020-41870" },
  { ano: 2020, tipo: "Artigo", titulo: "Application technology of boron via foliar and its effects on cotton crop phenology",
    autores: "BAIO, F. H. R. et al.", revista: "Brazilian Journal of Development", link: "https://doi.org/10.34117/bjdv6n2-149" },
  { ano: 2020, tipo: "Artigo", titulo: "Desarrollo de la mancha foliar por Bipolaris maydis (teleomorfo: Cochliobolus heterostrophus) en maíz dulce, en función de nitrógeno, potasio y silicio en invernadero",
    autores: "CASTELLANOS GONZÁLEZ, L. et al.", revista: "Ciencia & Tecnología Agropecuaria", link: "https://doi.org/10.21930/rcta.vol21_num3_art:1508" },
  { ano: 2020, tipo: "Artigo", titulo: "Liquid nitrogen fertilization on the yield and phenologic variables of narrow-row cotton",
    autores: "SILVA, D. D. M. et al.", revista: "Bioscience Journal", link: "https://doi.org/10.14393/bj-v36n6a2020-48156" },
  { ano: 2020, tipo: "Artigo", titulo: "Macronutrient deficiency in snap bean considering physiological, nutritional, and growth aspects",
    autores: "DE SOUZA OSÓRIO, C. R. W. et al.", revista: "PLOS ONE", link: "https://doi.org/10.1371/journal.pone.0234512" },
  { ano: 2020, tipo: "Artigo", titulo: "Nitrogen concentrations and proportions of ammonium and nitrate in the nutrition and growth of yellow passion fruit seedlings",
    autores: "BARBOSA DA SILVA, G. et al.", revista: "Journal of Plant Nutrition", link: "https://doi.org/10.1080/01904167.2020.1783299" },
  { ano: 2020, tipo: "Artigo", titulo: "Phosphorus Sources Combined with Doses of Organic Compost Increased the Population of Soil Microorganisms and P Level in the Soil and Plant and the Dry Matter of Sugarcane",
    autores: "CAIONE, G. et al.", revista: "Sugar Tech", link: "https://doi.org/10.1007/s12355-020-00878-z" },
  { ano: 2020, tipo: "Artigo", titulo: "Physiological performance of soybean genotypes grown under irrigated and rainfed conditions",
    autores: "COTRIM, M. F. et al.", revista: "Journal of Agronomy and Crop Science", link: "https://doi.org/10.1111/jac.12448" },
  { ano: 2020, tipo: "Artigo", titulo: "Physiological response and earliness of soybean genotypes to soil base saturation conditions",
    autores: "ALVES DE ANDRADE, C. et al.", revista: "Journal of Agronomy and Crop Science", link: "https://doi.org/10.1111/jac.12439" },
  { ano: 2020, tipo: "Artigo", titulo: "Relationship between vegetation indices and agronomic performance of maize varieties under different nitrogen rates",
    autores: "FLORES, M. D. S. et al.", revista: "Bioscience Journal", link: "https://doi.org/10.14393/bj-v36n5a2020-47993" },
  { ano: 2020, tipo: "Artigo", titulo: "Silicon increases chlorophyll and photosynthesis and improves height and NDVI of cotton (Gossypium hirsutum L. r. latifolium Hutch)",
    autores: "SANTOS, A. F. B. D. et al.", revista: "Research, Society and Development", link: "https://doi.org/10.33448/rsd-v9i7.3826" },
  { ano: 2020, tipo: "Artigo", titulo: "Silicon mitigates ammonium toxicity in plants",
    autores: "CAMPOS, C. N. S. et al.", revista: "Agronomy Journal", link: "https://doi.org/10.1002/agj2.20069" },
  { ano: 2019, tipo: "Artigo", titulo: "Nitrogen doses in topdressing affect vegetation indices and corn yield",
    autores: "BAIO, F. H. R. et al.", revista: "Bioscience Journal", link: "https://doi.org/10.14393/bj-v35n5a2019-42292" },
  { ano: 2019, tipo: "Artigo", titulo: "Nutritional Disorders of Macronutrients in Bletia catenulata",
    autores: "OLIVEIRA DE DAVID, C. H. et al.", revista: "HortScience", link: "https://doi.org/10.21273/hortsci14284-19" },
  { ano: 2019, tipo: "Artigo", titulo: "Studying the link between physiological performance of Crotalaria ochroleuca and the distribution of Ca, P, K and S in seeds with X-ray fluorescence",
    autores: "COTRIM, M. F. et al.", revista: "PLOS ONE", link: "https://doi.org/10.1371/journal.pone.0222987" },
  { ano: 2019, tipo: "Artigo", titulo: "Understanding the combining ability for physiological traits in soybean",
    autores: "TEODORO, L. P. R. et al.", revista: "PLOS ONE", link: "https://doi.org/10.1371/journal.pone.0226523" },
  { ano: 2018, tipo: "Artigo", titulo: "Relationship between cotton productivity and variability of NDVI obtained by landsat images",
    autores: "BAIO, F. H. R. et al.", revista: "Bioscience Journal", link: "https://doi.org/10.14393/bj-v34n6a2018-39583" },
  { ano: 2017, tipo: "Artigo", titulo: "Reactive natural phosphate enriched with filter cake enhances soil P content and noni seedlings growth",
    autores: "CAIONE, G. et al.", revista: "Acta Agriculturae Scandinavica, Section B — Soil & Plant Science", link: "https://doi.org/10.1080/09064710.2017.1349171" },
  { ano: 2016, tipo: "Artigo", titulo: "Effect of nitrogen fertilization on productivity and quality of Mombasa forage (Megathyrsus maximum cv. Mombasa)",
    autores: "MUNARI ESCARELA, C. et al.", revista: "Acta Agronómica", link: "https://doi.org/10.15446/acag.v66n1.53420" },
  { ano: 2015, tipo: "Artigo", titulo: "Phosphorus Fractionation in Soil Cultivated with Sugarcane Fertilized by Filter Cake and Phosphate Sources",
    autores: "CAIONE, G. et al.", revista: "Communications in Soil Science and Plant Analysis", link: "https://doi.org/10.1080/00103624.2015.1081926" },
  { ano: 2015, tipo: "Artigo", titulo: "Residual Effect of Zinc Application Doses and Methods on Nutrition and Productivity of Corn",
    autores: "MARI, G. F. et al.", revista: "American Journal of Plant Sciences", link: "https://doi.org/10.4236/ajps.2015.62034" },
  { ano: 2015, tipo: "Artigo", titulo: "Response of Sugarcane in a Red Ultisol to Phosphorus Rates, Phosphorus Sources, and Filter Cake",
    autores: "CAIONE, G. et al.", revista: "The Scientific World Journal", link: "https://doi.org/10.1155/2015/405970" },
  { ano: 2015, tipo: "Artigo", titulo: "Use of Silicon in Mitigating Ammonium Toxicity in Maize Plants",
    autores: "SILVA CAMPOS, C. N. et al.", revista: "American Journal of Plant Sciences", link: "https://doi.org/10.4236/ajps.2015.611178" },
  { ano: 2013, tipo: "Artigo", titulo: "Filter Cake and Vinasse as Fertilizers Contributing to Conservation Agriculture",
    autores: "PRADO, R. D. M.; CAIONE, G.; CAMPOS, C. N. S.", revista: "Applied and Environmental Soil Science", link: "https://doi.org/10.1155/2013/581984" }
];

/* Galeria do Instagram: cole o link de cada post ou vídeo (Reels) que deve aparecer.
   Para pegar o link: no Instagram, abra o post > ··· > Copiar link. Os mais novos primeiro. */
const INSTAGRAM_POSTS = [
  "https://www.instagram.com/reel/DgOOMJfBWet/",
  "https://www.instagram.com/reel/Df8AqafsWVqcXH5yW4NaWZXwe9B5E1kz6gufck0/",
  "https://www.instagram.com/reel/Dfm9QsQsuno/",
  "https://www.instagram.com/reel/DflAXBJsYpXQWj5Dj-kJ9q8CvxnQ95BN8MnOy00/",
  "https://www.instagram.com/reel/DfH3AJwRGITDMTB9Cfr1dJD6gQWuANLcJD_aCM0/",
  "https://www.instagram.com/reel/Dd6pXxnxDBt/",
  "https://www.instagram.com/reel/Dc1pt1cs1fl/",
  "https://www.instagram.com/reel/DZ52i1EMoEN/",
  "https://www.instagram.com/reel/DZYo8NmM1K8/",
  "https://www.instagram.com/reel/DWpYryBjqP9/",
  "https://www.instagram.com/reel/DWmzxOtjqq-/",
  "https://www.instagram.com/reel/DWhcCFiCdCV/",
  "https://www.instagram.com/reel/DWcsMifDoSD/",
  "https://www.instagram.com/reel/DWOumsqjjfV/",
];

/* Fotos próprias (opcional): envie a foto ao GitHub e escreva o nome aqui. */
const GALERIA = [
  // { foto: "dia-de-campo.jpg", legenda: "Dia de campo" },
];

const PERGUNTAS = [
  { p: "Preciso ter experiência para entrar?",
    r: "Não. O grupo recebe alunos desde os primeiros semestres e o aprendizado acontece na prática, junto com os mais experientes." },
  { p: "Quanto tempo preciso dedicar?",
    r: "Depende do projeto. Em geral são algumas horas por semana, com mais dedicação nas épocas de instalação e colheita dos experimentos." },
  { p: "Participar conta como atividade complementar?",
    r: "Sim, a participação pode ser comprovada com declaração do coordenador. Confira as regras do seu curso." },
  { p: "Quando abre seleção?",
    r: "Normalmente no início de cada semestre. Os avisos saem aqui no site e no Instagram do grupo." }
];
