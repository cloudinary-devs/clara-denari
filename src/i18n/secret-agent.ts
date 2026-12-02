// Translations for the second story (the Secret Agent). English, French, Spanish and Brazilian Portuguese. Agent messages (the Agent's
// tool output in agentTools.js) stay in English on purpose.

export interface SecretAgentTranslations {
  [key: string]: { en: string; fr: string; es?: string; 'pt-br'?: string };
}

// The manual links inside lab intros. The label and the screen-reader text are translated.
const manual = (href: string, label: string, sr: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer" class="font-bold text-primary underline decoration-dotted underline-offset-4 hover:text-sage transition-colors duration-200"><span aria-hidden="true">📖 </span>${label}<span class="sr-only"> (${sr})</span></a>`;

const SR_EN = 'the manual, opens in a new tab';
const SR_FR = 'le manuel, s\'ouvre dans un nouvel onglet';
const SR_ES = 'el manual, se abre en una pestaña nueva';
const SR_PT = 'o manual, abre em uma nova aba';

export const secretAgentTranslations: SecretAgentTranslations = {
  // ---- Story chrome -------------------------------------------------------
  'sa.game.title': {
    en: 'Clara Denari and the Secret Agent: The Case of the Counterfeit Countdown',
    fr: 'Clara Denari et l\'Agent secret : L\'affaire du compte à rebours contrefait',
    es: `Clara Denari y el Agente secreto: El caso de la cuenta regresiva falsificada`,
    'pt-br': `Clara Denari e o Agente Secreto: O caso da contagem regressiva falsificada`
  },
  'sa.common.ask_agent': { en: 'Ask the Secret Agent', fr: 'Demander à l\'Agent secret', es: `Preguntar al Agente secreto`, 'pt-br': `Perguntar ao Agente Secreto` },
  'sa.common.back_showroom': { en: 'Back to the showroom', fr: 'Retour au showroom', es: `Volver al showroom`, 'pt-br': `Voltar ao showroom` },
  'sa.common.return_start': { en: '🏠 Return to Start', fr: '🏠 Retour au début', es: `🏠 Volver al inicio`, 'pt-br': `🏠 Voltar ao início` },

  // ---- Page: index --------------------------------------------------------
  'sa.index.heading': { en: 'Countdown to Midnight', fr: 'Compte à rebours jusqu\'à minuit', es: `Cuenta regresiva hasta la medianoche`, 'pt-br': `Contagem regressiva para a meia-noite` },
  'sa.index.story': {
    en: `Monsieur Lenoir, Maison Vesper's lead product designer, was almost in tears. On his narrow shoulders lay the reputation of a venerable watch boutique that was boosting its declining sales with one more big effort: the launch of the Crepusculaire 2000, the most expensive watch ever designed.<br/><br/>It was 11:30 PM, with the launch scheduled for midnight, and the campaign was in chaos. The approved launch materials had been replaced with fakes, with doctored images, false prices and spurious claims. If the wrong image went out widely, Maison Vesper's credibility would be gone before the watch ever reached a customer.<br/><br/>Fortunately for Monsieur Lenoir, he had the most famous detective in town, Clara Denari, on speed dial. She would surely be able to get the launch back on track. "This feels like an expensive joke," Clara thought, as she entered the Maison's glittering showroom. But nobody was laughing.`,
    fr: `Monsieur Lenoir, designer produit en chef de Maison Vesper, était au bord des larmes. Sur ses épaules frêles reposait la réputation d'une vénérable boutique d'horlogerie qui tentait de relancer ses ventes en berne par un ultime grand effort : le lancement de la Crepusculaire 2000, la montre la plus chère jamais conçue.<br/><br/>Il était 23 h 30, le lancement était prévu à minuit, et la campagne était en plein chaos. Les visuels officiels avaient été remplacés par des faux : des images retouchées, de faux prix et des allégations mensongères. Si la mauvaise image était diffusée à grande échelle, la crédibilité de Maison Vesper serait ruinée avant même que la montre n'atteigne un seul client.<br/><br/>Heureusement pour Monsieur Lenoir, il avait dans ses numéros favoris la détective la plus célèbre de la ville, Clara Denari. Elle saurait sûrement remettre le lancement sur les rails. « On dirait une plaisanterie hors de prix », pensa Clara en entrant dans le showroom étincelant de la Maison. Mais personne ne riait.`,
    es: `Monsieur Lenoir, el diseñador de producto principal de Maison Vesper, estaba casi al borde de las lágrimas. Sobre sus estrechos hombros descansaba la reputación de una venerable boutique de relojes que buscaba impulsar sus ventas en declive con un esfuerzo más: el lanzamiento del Crepusculaire 2000, el reloj más caro jamás diseñado.<br/><br/>Eran las 11:30 de la noche, el lanzamiento estaba programado para la medianoche y la campaña era un caos. Los materiales de lanzamiento aprobados habían sido reemplazados por falsificaciones, con imágenes manipuladas, precios falsos y afirmaciones engañosas. Si la imagen equivocada se difundía ampliamente, la credibilidad de Maison Vesper se esfumaría antes de que el reloj llegara siquiera a un cliente.<br/><br/>Por suerte para Monsieur Lenoir, tenía en marcación rápida a la detective más famosa de la ciudad, Clara Denari. Seguro que ella lograría poner el lanzamiento de nuevo en marcha. «Esto parece una broma carísima», pensó Clara al entrar en el reluciente showroom de la Maison. Pero nadie se reía.`,
    'pt-br': `Monsieur Lenoir, designer de produto chefe da Maison Vesper, estava quase às lágrimas. Sobre seus ombros estreitos pesava a reputação de uma venerável boutique de relógios que tentava reerguer suas vendas em queda com mais um grande esforço: o lançamento do Crepusculaire 2000, o relógio mais caro já projetado.<br/><br/>Eram 23h30, o lançamento estava marcado para a meia-noite e a campanha estava um caos. Os materiais de lançamento aprovados tinham sido substituídos por falsificações, com imagens adulteradas, preços falsos e alegações enganosas. Se a imagem errada fosse amplamente divulgada, a credibilidade da Maison Vesper iria por água abaixo antes mesmo de o relógio chegar a um cliente.<br/><br/>Por sorte, Monsieur Lenoir tinha a detetive mais famosa da cidade, Clara Denari, na discagem rápida. Ela certamente conseguiria colocar o lançamento de volta nos trilhos. "Isso parece uma piada cara", pensou Clara ao entrar no showroom reluzente da Maison. Mas ninguém estava rindo.`
  },
  'sa.index.action': { en: 'Examine the Crepusculaire 2000', fr: 'Examiner la Crepusculaire 2000', es: `Examinar el Crepusculaire 2000`, 'pt-br': `Examinar o Crepusculaire 2000` },

  // ---- Page: watch (the launch brief) ------------------------------------
  'sa.watch.heading': { en: 'The Launch Brief', fr: 'Le dossier de lancement', es: `El informe de lanzamiento`, 'pt-br': `O briefing de lançamento` },
  'sa.watch.story': {
    en: `Clara examines the Crepusculaire 2000. "A bit gaudy," she thinks. Aloud she asks Monsieur Lenoir, "Show me the set of images that need to be published tonight as well as the doctored ones." Monsieur Lenoir shows Clara the image of the watch and the assets of a premium advertising campaign.<br/><br/>Then he shows images that have somehow been posted to the dark web: the same watch with a huge overlay stating that it is made of plastic. Others with doctored graffiti of goofy glasses and moustaches.<br/><br/>"This is a disaster," Clara says. "But we will soon find out who is behind this. Fortunately, I have a new weapon: my secret agent."`,
    fr: `Clara examine la Crepusculaire 2000. « Un peu tape-à-l'œil », pense-t-elle. À voix haute, elle demande à Monsieur Lenoir : « Montrez-moi les images qui doivent être publiées ce soir, ainsi que les images retouchées. » Monsieur Lenoir lui présente l'image de la montre et les visuels d'une campagne publicitaire haut de gamme.<br/><br/>Puis il lui montre des images qui ont, on ne sait comment, atterri sur le dark web : la même montre barrée d'une énorme inscription affirmant qu'elle est en plastique. D'autres, avec des graffitis de lunettes ridicules et de moustaches.<br/><br/>« C'est un désastre », dit Clara. « Mais nous saurons bientôt qui est derrière tout ça. Heureusement, j'ai une nouvelle arme : mon agent secret. »`,
    es: `Clara examina el Crepusculaire 2000. «Un poco ostentoso», piensa. En voz alta le pregunta a Monsieur Lenoir: «Muéstreme el conjunto de imágenes que deben publicarse esta noche, y también las manipuladas». Monsieur Lenoir le enseña a Clara la imagen del reloj y los recursos de una campaña publicitaria de primera categoría.<br/><br/>Luego le muestra imágenes que, de algún modo, han acabado en la dark web: el mismo reloj con una enorme superposición que dice que está hecho de plástico. Otras, con grafitis manipulados de lentes ridículos y bigotes.<br/><br/>«Esto es un desastre», dice Clara. «Pero pronto sabremos quién está detrás. Por suerte, tengo un arma nueva: mi agente secreto».`,
    'pt-br': `Clara examina o Crepusculaire 2000. "Um pouco espalhafatoso", pensa. Em voz alta, pergunta a Monsieur Lenoir: "Mostre-me o conjunto de imagens que precisam ser publicadas hoje à noite, e também as adulteradas." Monsieur Lenoir mostra a Clara a imagem do relógio e os materiais de uma campanha publicitária premium.<br/><br/>Depois mostra imagens que, de algum jeito, foram parar na dark web: o mesmo relógio com uma enorme sobreposição dizendo que ele é feito de plástico. Outras, com grafites adulterados de óculos bobos e bigodes.<br/><br/>"Isso é um desastre", diz Clara. "Mas logo vamos descobrir quem está por trás disso. Felizmente, tenho uma nova arma: meu agente secreto."`
  },
  'sa.watch.action': { en: 'Call the Secret Agent', fr: 'Appeler l\'Agent secret', es: `Llamar al Agente secreto`, 'pt-br': `Chamar o Agente Secreto` },
  'sa.watch.result': {
    en: `"Let's start from the beginning. Show me the original campaign assets."`,
    fr: `« Reprenons depuis le début. Montrez-moi les visuels originaux de la campagne. »`,
    es: `«Empecemos por el principio. Muéstreme los recursos originales de la campaña».`,
    'pt-br': `"Vamos começar do início. Mostre-me os materiais originais da campanha."`
  },

  // ---- Page: lab_vault (Lab 1) -------------------------------------------
  'sa.lab_vault.heading': { en: 'Lab 1: Determine the official images', fr: 'Lab 1: Déterminer les images officielles', es: `Lab 1: Determinar las imágenes oficiales`, 'pt-br': `Lab 1: Determinar as imagens oficiais` },
  'sa.lab_vault.intro': {
    en: `Spurious images have been uploaded to Maison Vesper's account. "Quickly, Monsieur Lenoir," Clara says, "we need to tell the real ones from the fakes." First, Clara makes sure that the Maison Vesper account can generate a list of the <code>official</code> images, adding <code>Resource list</code> under the <code>Restricted image types</code> in the Console's security settings.<br/><br/>Then she gets to work to tag the correct files. Clara doesn't tag files by hand. She queues the approved masters and re-files them through an ${manual('https://cloudinary.com/documentation/upload_presets', 'upload preset ', SR_EN)} that stamps every file with the <code>official</code> tag as it arrives.<br/><br/>But a preset is only as trustworthy as who can use it. Configure it, upload the queue, and check your tags. Then ask the Secret Agent, in plain English, to find every file in Maison Vesper's account that carries the tag, checked against the Resource list.`,
    fr: `Des images frauduleuses ont été téléversées sur le compte de Maison Vesper. « Vite, Monsieur Lenoir », dit Clara, « il faut distinguer les vraies images des fausses. » D'abord, Clara s'assure que le compte Maison Vesper peut générer la liste des images <code>official</code>, en ajoutant <code>Resource list</code> sous <code>Restricted image types</code> dans les paramètres de sécurité de la Console.<br/><br/>Puis elle se met au travail pour étiqueter les bons fichiers. Clara n'étiquette pas les fichiers à la main. Elle met en file d'attente les originaux approuvés et les reclasse via un ${manual('https://cloudinary.com/documentation/upload_presets', 'preset de téléversement ', SR_FR)} qui appose l'étiquette <code>official</code> sur chaque fichier à son arrivée.<br/><br/>Mais un preset n'est digne de confiance que selon ceux qui peuvent l'utiliser. Configurez-le, téléversez la file d'attente et vérifiez vos étiquettes. Demandez ensuite à l'Agent secret, en langage courant, de trouver tous les fichiers du compte de Maison Vesper qui portent l'étiquette, en s'appuyant sur la Resource list.`,
    es: `Se han subido imágenes falsas a la cuenta de Maison Vesper. «Rápido, Monsieur Lenoir», dice Clara, «tenemos que distinguir las verdaderas de las falsas». Primero, Clara se asegura de que la cuenta de Maison Vesper pueda generar una lista de las imágenes <code>official</code>, añadiendo <code>Resource list</code> en <code>Restricted image types</code> dentro de la configuración de seguridad de la Consola.<br/><br/>Luego se pone manos a la obra para etiquetar los archivos correctos. Clara no etiqueta los archivos a mano. Pone en cola los originales aprobados y los vuelve a archivar mediante un ${manual('https://cloudinary.com/documentation/upload_presets', 'preset de carga ', SR_ES)} que estampa la etiqueta <code>official</code> en cada archivo a medida que llega.<br/><br/>Pero un preset solo es tan confiable como quienes pueden usarlo. Configúralo, sube la cola y revisa tus etiquetas. Después pídele al Agente secreto, en lenguaje sencillo, que encuentre todos los archivos de la cuenta de Maison Vesper que llevan la etiqueta, comprobándolos con la Resource list.`,
    'pt-br': `Imagens falsas foram enviadas para a conta da Maison Vesper. "Rápido, Monsieur Lenoir", diz Clara, "precisamos separar as verdadeiras das falsas." Primeiro, Clara garante que a conta da Maison Vesper possa gerar uma lista das imagens <code>official</code>, adicionando <code>Resource list</code> em <code>Restricted image types</code> nas configurações de segurança do Console.<br/><br/>Depois, ela começa a etiquetar os arquivos corretos. Clara não etiqueta arquivos à mão. Ela coloca os originais aprovados em uma fila e os reenvia por meio de um ${manual('https://cloudinary.com/documentation/upload_presets', 'preset de upload ', SR_PT)} que carimba cada arquivo com a tag <code>official</code> assim que ele chega.<br/><br/>Mas um preset só é tão confiável quanto quem pode usá-lo. Configure-o, envie a fila e confira suas tags. Depois, peça ao Agente Secreto, em linguagem simples, que encontre todos os arquivos da conta da Maison Vesper que carregam a tag, conferindo com a Resource list.`
  },
  'sa.lab_vault.result': {
    en: 'The Agent has signed off. On to the next piece of the launch.',
    fr: 'L\'Agent a donné son feu vert. Passons à l\'élément suivant du lancement.',
    es: `El Agente dio su visto bueno. Pasemos a la siguiente pieza del lanzamiento.`,
    'pt-br': `O Agente deu o aval. Vamos à próxima peça do lançamento.`
  },

  // ---- Page: vault_reveal -------------------------------------------------
  'sa.vault_reveal.heading': { en: 'Securing the Assets', fr: 'Sécuriser les visuels', es: `Proteger los recursos`, 'pt-br': `Protegendo os materiais` },
  'sa.vault_reveal.story': {
    en: `The Secret Agent was able to quickly identify images that are properly tagged.<br/><br/>"It didn't guess which one looked most real," Clara says. "It just checked which one was identified by us as official."<br/><br/>Still, there's a problem. Two doctored images were uploaded to the account by a remote fetch: Maison Vesper's cloud had been willing to pull in an image from any website on the internet. "Open fetch is the door," Clara says. "We had better close it."`,
    fr: `L'Agent secret a rapidement identifié les images correctement étiquetées.<br/><br/>« Il n'a pas deviné laquelle avait l'air la plus authentique », dit Clara. « Il a simplement vérifié laquelle nous avions identifiée comme officielle. »<br/><br/>Pourtant, il reste un problème. Deux images retouchées ont été téléversées sur le compte par récupération à distance : le cloud de Maison Vesper acceptait d'importer une image depuis n'importe quel site de l'internet. « Le fetch ouvert, c'est la porte », dit Clara. « Mieux vaut la fermer. »`,
    es: `El Agente secreto pudo identificar rápidamente las imágenes que están bien etiquetadas.<br/><br/>«No adivinó cuál parecía más real», dice Clara. «Solo comprobó cuál habíamos identificado nosotros como oficial».<br/><br/>Aun así, hay un problema. Dos imágenes manipuladas se subieron a la cuenta mediante una descarga remota: la nube de Maison Vesper estaba dispuesta a traer una imagen de cualquier sitio web de internet. «El fetch abierto es la puerta», dice Clara. «Más vale que la cerremos».`,
    'pt-br': `O Agente Secreto conseguiu identificar rapidamente as imagens que estão corretamente etiquetadas.<br/><br/>"Ele não adivinhou qual parecia mais real", diz Clara. "Apenas verificou qual havíamos identificado como oficial."<br/><br/>Mesmo assim, há um problema. Duas imagens adulteradas foram enviadas para a conta por uma busca remota: a nuvem da Maison Vesper estava disposta a puxar uma imagem de qualquer site da internet. "O fetch aberto é a porta", diz Clara. "É melhor fecharmos."`
  },
  'sa.vault_reveal.action': { en: 'Lock the door', fr: 'Verrouiller la porte', es: `Cerrar la puerta con llave`, 'pt-br': `Trancar a porta` },
  'sa.vault_reveal.result': {
    en: 'Clara opens the manual to the page on uploads.',
    fr: 'Clara ouvre le manuel à la page sur les téléversements.',
    es: `Clara abre el manual en la página sobre cargas.`,
    'pt-br': `Clara abre o manual na página sobre uploads.`
  },

  // ---- Page: lab_close (Lab 2) --------------------------------------------
  'sa.lab_close.heading': { en: 'Lab 2: Lock the Door', fr: 'Lab 2: Verrouiller la porte', es: `Lab 2: Cerrar la puerta con llave`, 'pt-br': `Lab 2: Trancar a porta` },
  'sa.lab_close.intro': {
    en: `Someone has been able to upload images to Maison Vesper's account by abusing an ${manual('https://cloudinary.com/documentation/fetch_remote_images', 'open fetch ', SR_EN)} policy. Clara needs to lock down the account so that only Maison Vesper can fetch images from its own website. Allow fetching only from <strong>maisonvesper.com</strong>, then delete the remaining fake images.`,
    fr: `Quelqu'un a pu téléverser des images sur le compte de Maison Vesper en abusant d'une politique de ${manual('https://cloudinary.com/documentation/fetch_remote_images', 'fetch ouvert ', SR_FR)}. Clara doit verrouiller le compte pour que seule Maison Vesper puisse récupérer des images depuis son propre site. Autorisez le fetch uniquement depuis <strong>maisonvesper.com</strong>, puis supprimez les dernières fausses images.`,
    es: `Alguien ha logrado subir imágenes a la cuenta de Maison Vesper abusando de una política de ${manual('https://cloudinary.com/documentation/fetch_remote_images', 'fetch abierto ', SR_ES)}. Clara necesita blindar la cuenta para que solo Maison Vesper pueda traer imágenes de su propio sitio web. Permite el fetch únicamente desde <strong>maisonvesper.com</strong> y luego elimina las imágenes falsas que quedan.`,
    'pt-br': `Alguém conseguiu enviar imagens para a conta da Maison Vesper abusando de uma política de ${manual('https://cloudinary.com/documentation/fetch_remote_images', 'fetch aberto ', SR_PT)}. Clara precisa blindar a conta para que somente a Maison Vesper possa buscar imagens do próprio site. Permita o fetch apenas de <strong>maisonvesper.com</strong> e depois exclua as imagens falsas que restarem.`
  },
  'sa.lab_close.result': {
    en: 'Fetch is locked and the two fakes are gone. But a rogue transformation has appeared on the hero image.',
    fr: 'Le fetch est verrouillé et les deux faux ont disparu. Mais une transformation sauvage est apparue sur l\'image principale.',
    es: `El fetch está bloqueado y las dos falsificaciones han desaparecido. Pero ha aparecido una transformación rebelde en la imagen principal.`,
    'pt-br': `O fetch está bloqueado e as duas falsificações sumiram. Mas uma transformação rebelde apareceu na imagem principal.`
  },

  // ---- Page: rogue_transformation -----------------------------------------
  'sa.rogue.heading': { en: 'The Stranger\'s URL', fr: 'L\'URL de l\'inconnu', es: `La URL del desconocido`, 'pt-br': `A URL do desconhecido` },
  'sa.rogue.story': {
    en: `Clara recalls that there were three unauthorized images in the Maison Vesper account. The two doctored images were cleared, but still there's a URL with an overlay created by an unauthorized transformation. Someone has altered an official image by just adding some parameters to the URL. This shouldn't be possible.<br/><br/>"Our cloud builds any transformation anyone asks for," Clara says. "A stranger can put whatever they like on our images, so let's stop that right now."`,
    fr: `Clara se rappelle qu'il y avait trois images non autorisées sur le compte de Maison Vesper. Les deux images retouchées ont été supprimées, mais il reste une URL dont l'incrustation a été créée par une transformation non autorisée. Quelqu'un a modifié une image officielle en ajoutant simplement quelques paramètres à l'URL. Cela ne devrait pas être possible.<br/><br/>« Notre cloud génère n'importe quelle transformation que l'on lui demande », dit Clara. « Un inconnu peut mettre ce qu'il veut sur nos images, alors mettons fin à ça tout de suite. »`,
    es: `Clara recuerda que había tres imágenes no autorizadas en la cuenta de Maison Vesper. Las dos imágenes manipuladas fueron eliminadas, pero todavía queda una URL con una superposición creada por una transformación no autorizada. Alguien ha alterado una imagen oficial con solo añadir algunos parámetros a la URL. Esto no debería ser posible.<br/><br/>«Nuestra nube genera cualquier transformación que se le pida», dice Clara. «Un desconocido puede poner lo que quiera en nuestras imágenes, así que detengamos eso ahora mismo».`,
    'pt-br': `Clara lembra que havia três imagens não autorizadas na conta da Maison Vesper. As duas imagens adulteradas foram removidas, mas ainda existe uma URL com uma sobreposição criada por uma transformação não autorizada. Alguém alterou uma imagem oficial apenas adicionando alguns parâmetros à URL. Isso não deveria ser possível.<br/><br/>"Nossa nuvem cria qualquer transformação que alguém peça", diz Clara. "Um desconhecido pode colocar o que quiser nas nossas imagens, então vamos acabar com isso agora mesmo."`
  },
  'sa.rogue.action': { en: 'Secure the URLs', fr: 'Sécuriser les URL', es: `Proteger las URL`, 'pt-br': `Proteger as URLs` },
  'sa.rogue.result': { en: 'Time to protect the URLs.', fr: 'Il est temps de protéger les URL.', es: `Es hora de proteger las URL.`, 'pt-br': `Hora de proteger as URLs.` },

  // ---- Page: lab_url (Lab 3) ----------------------------------------------
  'sa.lab_url.heading': { en: 'Lab 3: Secure the URLs', fr: 'Lab 3: Sécuriser les URL', es: `Lab 3: Proteger las URL`, 'pt-br': `Lab 3: Proteger as URLs` },
  'sa.lab_url.intro': {
    en: `The original watch image stands by itself with no overlay. A stranger typed some parameters into its URL, and the cloud built it and cached it for anyone to see. Turn on ${manual('https://cloudinary.com/documentation/control_access_to_media#strict_transformations', 'strict transformations', SR_EN)}, to make sure only authorized transformations are applied. Monsieur Lenoir is already deleting the images the stranger's URL cached, working away in the background. Meanwhile, Clara signs the Maison's own URL, so only the Maison can change it.`,
    fr: `L'image d'origine de la montre est là, seule, sans incrustation. Un inconnu a tapé quelques paramètres dans son URL, et le cloud l'a générée et mise en cache pour que tout le monde la voie. Activez les ${manual('https://cloudinary.com/documentation/control_access_to_media#strict_transformations', 'transformations strictes', SR_FR)}, pour garantir que seules les transformations autorisées sont appliquées. Monsieur Lenoir supprime déjà les images mises en cache par l'URL de l'inconnu, en travaillant en arrière-plan. Pendant ce temps, Clara signe l'URL de la Maison, pour que seule la Maison puisse la modifier.`,
    es: `La imagen original del reloj aparece sola, sin superposición. Un desconocido escribió algunos parámetros en su URL, y la nube la generó y la guardó en caché para que cualquiera la viera. Activa las ${manual('https://cloudinary.com/documentation/control_access_to_media#strict_transformations', 'transformaciones estrictas', SR_ES)} para asegurarte de que solo se apliquen transformaciones autorizadas. Monsieur Lenoir ya está borrando las imágenes que la URL del desconocido dejó en caché, trabajando en segundo plano. Mientras tanto, Clara firma la URL de la Maison, para que solo la Maison pueda modificarla.`,
    'pt-br': `A imagem original do relógio aparece sozinha, sem sobreposição. Um desconhecido digitou alguns parâmetros na URL dela, e a nuvem a gerou e a guardou em cache para qualquer um ver. Ative as ${manual('https://cloudinary.com/documentation/control_access_to_media#strict_transformations', 'transformações estritas', SR_PT)} para garantir que somente transformações autorizadas sejam aplicadas. Monsieur Lenoir já está apagando as imagens que a URL do desconhecido deixou em cache, trabalhando em segundo plano. Enquanto isso, Clara assina a URL da própria Maison, para que somente a Maison possa alterá-la.`
  },
  'sa.lab_url.result': {
    en: 'The URLs are protected. Time to check on Monsieur Lenoir.',
    fr: 'Les URL sont protégées. Allons voir où en est Monsieur Lenoir.',
    es: `Las URL están protegidas. Es hora de ver cómo va Monsieur Lenoir.`,
    'pt-br': `As URLs estão protegidas. Hora de ver como está Monsieur Lenoir.`
  },

  // ---- Page: showroom -----------------------------------------------------
  'sa.showroom.heading': { en: 'Back in the Showroom', fr: 'De retour au showroom', es: `De vuelta en el showroom`, 'pt-br': `De volta ao showroom` },
  'sa.showroom.story': {
    en: `Back in the showroom, Clara hears Monsieur Lenoir's phone ringing off the hook. Even though the cached images of the doctored watches have been removed by a frantic Monsieur Lenoir, the CEO of Maison Vesper has already seen some of them.<br/><br/>"Strict transformations and signed URLs mean nobody can make another awful overlay," Clara says. "But the images people have already seen are out there. We can't recall them, so let's mark what is ours."`,
    fr: `De retour au showroom, Clara entend le téléphone de Monsieur Lenoir sonner sans arrêt. Même si Monsieur Lenoir, paniqué, a supprimé les images mises en cache des montres retouchées, la PDG de Maison Vesper en a déjà vu certaines.<br/><br/>« Les transformations strictes et les URL signées garantissent que personne ne pourra refaire une horrible incrustation », dit Clara. « Mais les images que les gens ont déjà vues circulent. Nous ne pouvons pas les rappeler, alors marquons ce qui est à nous. »`,
    es: `De vuelta en el showroom, Clara oye el teléfono de Monsieur Lenoir sonar sin parar. Aunque un frenético Monsieur Lenoir ha eliminado las imágenes en caché de los relojes manipulados, la directora general de Maison Vesper ya ha visto algunas.<br/><br/>«Las transformaciones estrictas y las URL firmadas significan que nadie podrá crear otra superposición horrible», dice Clara. «Pero las imágenes que la gente ya vio siguen circulando. No podemos retirarlas, así que marquemos lo que es nuestro».`,
    'pt-br': `De volta ao showroom, Clara ouve o telefone de Monsieur Lenoir tocando sem parar. Mesmo que um frenético Monsieur Lenoir tenha removido as imagens em cache dos relógios adulterados, a CEO da Maison Vesper já viu algumas delas.<br/><br/>"Transformações estritas e URLs assinadas significam que ninguém vai conseguir criar outra sobreposição horrível", diz Clara. "Mas as imagens que as pessoas já viram estão por aí. Não podemos recolhê-las, então vamos marcar o que é nosso."`
  },
  'sa.showroom.action': { en: 'Mark what is ours', fr: 'Marquer ce qui est à nous', es: `Marcar lo que es nuestro`, 'pt-br': `Marcar o que é nosso` },
  'sa.showroom.result': { en: 'Time to watermark the official images.', fr: 'Il est temps de filigraner les images officielles.', es: `Es hora de poner la marca de agua a las imágenes oficiales.`, 'pt-br': `Hora de colocar marca d'água nas imagens oficiais.` },

  // ---- Page: lab_watermark (Lab 4) ----------------------------------------
  'sa.lab_watermark.heading': { en: 'Lab 4: Watermark and version the image', fr: 'Lab 4: Filigraner et versionner l\'image', es: `Lab 4: Poner marca de agua y versionar la imagen`, 'pt-br': `Lab 4: Marca d'água e versão da imagem` },
  'sa.lab_watermark.intro': {
    en: `The overlay on the official watch image has been removed and the cache cleared, but it seems that more is needed to mark the images as official. You can add a watermark to assure the public that what they see is what they will get.<br/><br/>Maison Vesper's watermark is already in the cloud. In the Lab, choose the right transformation to lay it over the watch image, in the corner and pinned to a version. When it is right, the watch image on this page changes to the watermarked one. The Agent will then check that it looks correct.`,
    fr: `L'incrustation sur l'image officielle de la montre a été supprimée et le cache vidé, mais il semble qu'il faille davantage pour marquer les images comme officielles. Vous pouvez ajouter un filigrane pour assurer au public que ce qu'il voit est bien ce qu'il obtiendra.<br/><br/>Le filigrane de Maison Vesper est déjà dans le cloud. Dans le Lab, choisissez la bonne transformation pour le poser sur l'image de la montre, dans un coin et épinglé à une version. Lorsque c'est correct, l'image de la montre sur cette page devient celle qui porte le filigrane. L'Agent vérifiera ensuite que le résultat est bon.`,
    es: `La superposición de la imagen oficial del reloj se ha eliminado y la caché se ha vaciado, pero parece que hace falta algo más para marcar las imágenes como oficiales. Puedes añadir una marca de agua para asegurar al público que lo que ve es lo que va a recibir.<br/><br/>La marca de agua de Maison Vesper ya está en la nube. En el Lab, elige la transformación correcta para colocarla sobre la imagen del reloj, en una esquina y fijada a una versión. Cuando sea correcta, la imagen del reloj de esta página cambiará a la que lleva la marca de agua. Después, el Agente comprobará que se vea bien.`,
    'pt-br': `A sobreposição na imagem oficial do relógio foi removida e o cache foi limpo, mas parece que é preciso mais para marcar as imagens como oficiais. Você pode adicionar uma marca d'água para garantir ao público que o que ele vê é o que vai receber.<br/><br/>A marca d'água da Maison Vesper já está na nuvem. No Lab, escolha a transformação certa para colocá-la sobre a imagem do relógio, em um canto e fixada em uma versão. Quando estiver certo, a imagem do relógio nesta página muda para a versão com marca d'água. Depois, o Agente vai conferir se ficou correto.`
  },
  'sa.lab_watermark.action': { en: 'On to the launch film', fr: 'Place au film de lancement', es: `Pasar a la película de lanzamiento`, 'pt-br': `Seguir para o filme de lançamento` },
  'sa.lab_watermark.result': {
    en: 'The Agent has signed off. On to the next last of the launch.',
    fr: 'L\'Agent a donné son feu vert. Passons au dernier élément du lancement.',
    es: `El Agente dio su visto bueno. Pasemos a lo último del lanzamiento.`,
    'pt-br': `O Agente deu o aval. Vamos ao último item do lançamento.`
  },

  // ---- Page: lab_video (Lab 5) --------------------------------------------
  'sa.lab_video.heading': { en: 'Lab 5: Trim the Film', fr: 'Lab 5: Couper le film', es: `Lab 5: Recortar la película`, 'pt-br': `Lab 5: Cortar o filme` },
  'sa.lab_video.intro': {
    en: `"There's one more problem", said Monsieur Lenoir, who was visibly relaxing. "Our launch video has a stray, off-brand cover image that sits in the first second of the launch film, and it must not reach our marketing channels." "We can fix this easily", said Clara. "Let's trim it in the lab using a transformation."`,
    fr: `« Il y a encore un problème », dit Monsieur Lenoir, qui se détendait visiblement. « Notre vidéo de lancement contient une image de couverture parasite, hors charte, dans la première seconde du film, et elle ne doit pas arriver sur nos canaux marketing. » « On peut régler ça facilement », dit Clara. « Coupons-la dans le lab à l'aide d'une transformation. »`,
    es: `«Hay un problema más», dijo Monsieur Lenoir, que se relajaba visiblemente. «Nuestro vídeo de lanzamiento tiene una imagen de portada perdida, fuera de la marca, en el primer segundo de la película, y no debe llegar a nuestros canales de marketing». «Podemos arreglarlo fácilmente», dijo Clara. «Recortémoslo en el lab con una transformación».`,
    'pt-br': `"Há mais um problema", disse Monsieur Lenoir, que visivelmente relaxava. "Nosso vídeo de lançamento tem uma imagem de capa perdida, fora da marca, no primeiro segundo do filme, e ela não pode chegar aos nossos canais de marketing." "Isso a gente resolve fácil", disse Clara. "Vamos cortá-la no lab usando uma transformação."`
  },
  'sa.lab_video.action': { en: 'Open the Dossier', fr: 'Ouvrir le dossier', es: `Abrir el expediente`, 'pt-br': `Abrir o dossiê` },
  'sa.lab_video.result': {
    en: 'The film is trimmed. On to the final dossier.',
    fr: 'Le film est coupé. Passons au dossier final.',
    es: `La película está recortada. Pasemos al expediente final.`,
    'pt-br': `O filme está cortado. Vamos ao dossiê final.`
  },

  // ---- Page: dossier ------------------------------------------------------
  'sa.dossier.heading': { en: 'Midnight Dossier', fr: 'Le dossier de minuit', es: `El expediente de medianoche`, 'pt-br': `O dossiê da meia-noite` },
  'sa.dossier.intro': {
    en: `The clock is almost at midnight. Clara opens the dossier one last time to confirm every piece of evidence traces back to the approved launch brief before the channels start announcing the launch automatically.`,
    fr: `L'horloge approche de minuit. Clara ouvre le dossier une dernière fois pour confirmer que chaque preuve remonte bien au dossier de lancement approuvé, avant que les canaux ne commencent à annoncer le lancement automatiquement.`,
    es: `Falta poco para la medianoche. Clara abre el expediente por última vez para confirmar que cada prueba se remonta al informe de lanzamiento aprobado antes de que los canales empiecen a anunciar el lanzamiento automáticamente.`,
    'pt-br': `O relógio está quase marcando meia-noite. Clara abre o dossiê uma última vez para confirmar que cada prova remonta ao briefing de lançamento aprovado antes que os canais comecem a anunciar o lançamento automaticamente.`
  },
  'sa.dossier.success_title': { en: '🎉 Launch Approved!', fr: '🎉 Lancement approuvé !', es: `🎉 ¡Lanzamiento aprobado!`, 'pt-br': `🎉 Lançamento aprovado!` },
  'sa.dossier.success_1': {
    en: `At 11:59, Clara closes the dossier: the launch brief, the closed vault, the watermarked social assets, the secured image URLs and the trimmed release film, every one of them traced back to a single approved source. The counterfeit material sits quarantined, flagged, and out of reach of every channel about to go live. At midnight, Maison Vesper's true campaign, and nothing else, reaches the world.`,
    fr: `À 23 h 59, Clara referme le dossier : le dossier de lancement, le coffre verrouillé, les visuels filigranés pour les réseaux sociaux, les URL d'images sécurisées et le film de lancement coupé, tous remontent à une seule source approuvée. Le matériel contrefait est en quarantaine, signalé et hors de portée de chaque canal sur le point de passer en ligne. À minuit, la véritable campagne de Maison Vesper, et rien d'autre, est dévoilée au monde.`,
    es: `A las 11:59, Clara cierra el expediente: el informe de lanzamiento, la bóveda cerrada, los recursos con marca de agua para redes sociales, las URL de imágenes protegidas y la película de lanzamiento recortada, todos ellos rastreados hasta una única fuente aprobada. El material falsificado queda en cuarentena, señalado y fuera del alcance de todos los canales que están a punto de salir en directo. A medianoche, la verdadera campaña de Maison Vesper, y nada más, llega al mundo.`,
    'pt-br': `Às 23h59, Clara fecha o dossiê: o briefing de lançamento, o cofre trancado, os materiais com marca d'água para as redes sociais, as URLs de imagens protegidas e o filme de lançamento cortado, todos rastreados até uma única fonte aprovada. O material falsificado fica em quarentena, sinalizado e fora do alcance de todos os canais que estão prestes a entrar no ar. À meia-noite, a verdadeira campanha da Maison Vesper, e nada mais, chega ao mundo.`
  },
  'sa.dossier.success_2': {
    en: `Monsieur Lenoir sits down, relieved. "The launch is perfect," he says. "Thanks to you, Clara, and your Secret Agent. Would you like to try on the watch?" Clara can't resist. She snaps the watch's clasp closed and feels the weight of the timepiece on her wrist. "It's perfect," she says, feeling strangely glamorous. "And so is the launch."`,
    fr: `Monsieur Lenoir s'assoit, soulagé. « Le lancement est parfait », dit-il. « Grâce à vous, Clara, et à votre Agent secret. Voulez-vous essayer la montre ? » Clara ne peut y résister. Elle referme le fermoir de la montre et sent le poids du garde-temps à son poignet. « Elle est parfaite », dit-elle, se sentant étrangement glamour. « Et le lancement aussi. »`,
    es: `Monsieur Lenoir se sienta, aliviado. «El lanzamiento es perfecto», dice. «Gracias a usted, Clara, y a su Agente secreto. ¿Le gustaría probarse el reloj?». Clara no puede resistirse. Cierra el broche del reloj y siente el peso de la pieza en la muñeca. «Es perfecto», dice, sintiéndose extrañamente glamurosa. «Y el lanzamiento también».`,
    'pt-br': `Monsieur Lenoir se senta, aliviado. "O lançamento está perfeito", diz ele. "Graças à senhora, Clara, e ao seu Agente Secreto. Gostaria de experimentar o relógio?" Clara não resiste. Ela fecha o fecho do relógio e sente o peso da peça no pulso. "É perfeito", diz, sentindo-se estranhamente glamourosa. "E o lançamento também."`
  },
  'sa.dossier.incomplete_title': { en: '🔍 Dossier Incomplete', fr: '🔍 Dossier incomplet', es: `🔍 Expediente incompleto`, 'pt-br': `🔍 Dossiê incompleto` },
  'sa.dossier.incomplete': {
    en: `It's almost midnight, and the dossier isn't complete. Go back through the investigation and make sure every piece of verified evidence has been logged before the launch goes out.`,
    fr: `Il est presque minuit et le dossier n'est pas complet. Reprenez l'enquête et assurez-vous que chaque preuve vérifiée a été consignée avant que le lancement ne parte.`,
    es: `Falta poco para la medianoche y el expediente no está completo. Repasa la investigación y asegúrate de que cada prueba verificada esté registrada antes de que salga el lanzamiento.`,
    'pt-br': `É quase meia-noite e o dossiê não está completo. Reveja a investigação e confira se cada prova verificada foi registrada antes de o lançamento ir ao ar.`
  },
  'sa.dossier.needed': { en: 'Evidence still needed:', fr: 'Preuves encore manquantes :', es: `Pruebas que aún faltan:`, 'pt-br': `Provas que ainda faltam:` },

  // ---- Game actions on the story-2 pages ---------------------------------
  'gameaction.coffee_break.text': { en: 'Take a coffee break', fr: 'Faire une pause café', es: `Tomar un descanso para un café`, 'pt-br': `Fazer uma pausa para o café` },
  'gameaction.coffee_break.result': {
    en: `You don't have time, unfortunately, and Monsieur Lenoir would probably have a panic attack if you left right now. Better keep going.`,
    fr: `Vous n'avez pas le temps, hélas, et Monsieur Lenoir ferait sans doute une crise de panique si vous partiez maintenant. Mieux vaut continuer.`,
    es: `Por desgracia no tienes tiempo, y a Monsieur Lenoir probablemente le daría un ataque de pánico si te fueras ahora. Mejor seguir adelante.`,
    'pt-br': `Você não tem tempo, infelizmente, e Monsieur Lenoir provavelmente teria um ataque de pânico se você saísse agora. Melhor continuar.`
  },
  'gameaction.order_pizza.text': { en: 'Order a pizza', fr: 'Commander une pizza', es: `Pedir una pizza`, 'pt-br': `Pedir uma pizza` },
  'gameaction.order_pizza.result': {
    en: `You feel a little hungry, so decide to order a pizza. Monsieur Lenoir prefers black truffles but settles for mushrooms.`,
    fr: `Vous avez un peu faim et décidez de commander une pizza. Monsieur Lenoir préfère les truffes noires, mais se contente de champignons.`,
    es: `Tienes un poco de hambre, así que decides pedir una pizza. Monsieur Lenoir prefiere las trufas negras, pero se conforma con champiñones.`,
    'pt-br': `Você está com um pouco de fome, então decide pedir uma pizza. Monsieur Lenoir prefere trufas negras, mas se contenta com cogumelos.`
  },
  'gameaction.answer_phone.text': { en: 'Answer the phone', fr: 'Répondre au téléphone', es: `Contestar el teléfono`, 'pt-br': `Atender o telefone` },
  'gameaction.answer_phone.result': {
    en: `It's the CEO, and she's not happy. You assure her that you're taking care of everything, and continue working.`,
    fr: `C'est la PDG, et elle n'est pas contente. Vous lui assurez que vous vous occupez de tout, et vous continuez à travailler.`,
    es: `Es la directora general, y no está contenta. Le aseguras que te estás ocupando de todo y sigues trabajando.`,
    'pt-br': `É a CEO, e ela não está nada feliz. Você garante que está cuidando de tudo e continua trabalhando.`
  },

  // ---- Evidence items (secret_agent_items.json) ---------------------------
  'sa.evidence.1.button': { en: 'File the Launch brief', fr: 'Classer le dossier de lancement', es: `Archivar el informe de lanzamiento`, 'pt-br': `Arquivar o briefing de lançamento` },
  'sa.evidence.1.name': { en: 'Launch brief', fr: 'Dossier de lancement', es: `Informe de lanzamiento`, 'pt-br': `Briefing de lançamento` },
  'sa.evidence.1.result': {
    en: 'Clara uploads the approved files and tags them. She now has the approved launch brief and its asset manifest as the single source of truth. Now she can check any doctored images against this record.',
    fr: 'Clara téléverse les fichiers approuvés et les étiquette. Elle dispose maintenant du dossier de lancement approuvé et de son manifeste de visuels comme unique source de vérité. Elle peut désormais comparer toute image retouchée à ce registre.',
    es: `Clara sube los archivos aprobados y los etiqueta. Ahora tiene el informe de lanzamiento aprobado y su manifiesto de recursos como única fuente de verdad. Ya puede comparar cualquier imagen manipulada con este registro.`,
    'pt-br': `Clara envia os arquivos aprovados e os etiqueta. Agora ela tem o briefing de lançamento aprovado e seu manifesto de materiais como única fonte da verdade. Já pode comparar qualquer imagem adulterada com este registro.`
  },
  'sa.evidence.2.button': { en: 'Close the Vault', fr: 'Fermer le coffre', es: `Cerrar la bóveda`, 'pt-br': `Trancar o cofre` },
  'sa.evidence.2.name': { en: 'Vault', fr: 'Coffre', es: `Bóveda`, 'pt-br': `Cofre` },
  'sa.evidence.2.result': {
    en: 'The vault is closed to outsiders. Maison Vesper\'s cloud will now fetch images only from its own domain, so no more fakes can slip in.',
    fr: 'Le coffre est fermé aux étrangers. Le cloud de Maison Vesper ne récupérera désormais des images que depuis son propre domaine : plus aucun faux ne pourra s\'y glisser.',
    es: `La bóveda está cerrada para los extraños. La nube de Maison Vesper ahora traerá imágenes solo de su propio dominio, así que no se colarán más falsificaciones.`,
    'pt-br': `O cofre está fechado para estranhos. A nuvem da Maison Vesper agora buscará imagens apenas do próprio domínio, então nenhuma falsificação a mais vai entrar.`
  },
  'sa.evidence.3.button': { en: 'Watermark the Social media assets', fr: 'Filigraner les visuels pour les réseaux sociaux', es: `Poner marca de agua a los recursos para redes sociales`, 'pt-br': `Colocar marca d'água nos materiais para redes sociais` },
  'sa.evidence.3.name': { en: 'Social media assets', fr: 'Visuels pour les réseaux sociaux', es: `Recursos para redes sociales`, 'pt-br': `Materiais para redes sociais` },
  'sa.evidence.3.result': {
    en: 'The official images carry the Maison Vesper watermark and the watermarked versions are added to the dossier.',
    fr: 'Les images officielles portent le filigrane de Maison Vesper et les versions filigranées sont ajoutées au dossier.',
    es: `Las imágenes oficiales llevan la marca de agua de Maison Vesper y las versiones con marca de agua se añaden al expediente.`,
    'pt-br': `As imagens oficiais levam a marca d'água da Maison Vesper e as versões com marca d'água são adicionadas ao dossiê.`
  },
  'sa.evidence.4.button': { en: 'Secure the Image URLs', fr: 'Sécuriser les URL des images', es: `Proteger las URL de las imágenes`, 'pt-br': `Proteger as URLs das imagens` },
  'sa.evidence.4.name': { en: 'Image URLs', fr: 'URL des images', es: `URL de las imágenes`, 'pt-br': `URLs das imagens` },
  'sa.evidence.4.result': {
    en: 'The official image URLs are signed and strict transformations are on, so nobody else can add an overlay or have one cached.',
    fr: 'Les URL des images officielles sont signées et les transformations strictes sont activées : personne d\'autre ne peut ajouter une incrustation ni en faire mettre une en cache.',
    es: `Las URL de las imágenes oficiales están firmadas y las transformaciones estrictas están activadas, así que nadie más puede añadir una superposición ni lograr que se guarde una en caché.`,
    'pt-br': `As URLs das imagens oficiais estão assinadas e as transformações estritas estão ativadas, então ninguém mais pode adicionar uma sobreposição nem fazer uma ser guardada em cache.`
  },
  'sa.evidence.5.button': { en: 'Trim the Release video', fr: 'Couper la vidéo de lancement', es: `Recortar el vídeo de lanzamiento`, 'pt-br': `Cortar o vídeo de lançamento` },
  'sa.evidence.5.name': { en: 'Release video', fr: 'Vidéo de lancement', es: `Vídeo de lanzamiento`, 'pt-br': `Vídeo de lançamento` },
  'sa.evidence.5.result': {
    en: 'The campaign launch video is trimmed, completing the dossier.',
    fr: 'La vidéo de lancement de la campagne est coupée, ce qui complète le dossier.',
    es: `El vídeo de lanzamiento de la campaña está recortado, con lo que se completa el expediente.`,
    'pt-br': `O vídeo de lançamento da campanha está cortado, o que completa o dossiê.`
  },

  // ---- Evidence ledger / vault pane / agent panel chrome -------------------
  'sa.ledger.title': { en: 'Official Launch Brief', fr: 'Dossier de lancement officiel', es: `Informe de lanzamiento oficial`, 'pt-br': `Briefing de lançamento oficial` },
  'sa.ledger.empty': { en: 'The official images are not filed yet.', fr: 'Les images officielles ne sont pas encore classées.', es: `Las imágenes oficiales aún no están archivadas.`, 'pt-br': `As imagens oficiais ainda não foram arquivadas.` },
  'sa.ledger.watermarked_alt': {
    en: 'Official watch image with the Maison Vesper watermark',
    fr: 'Image officielle de la montre avec le filigrane Maison Vesper',
    es: `Imagen oficial del reloj con la marca de agua de Maison Vesper`,
    'pt-br': `Imagem oficial do relógio com a marca d'água da Maison Vesper`
  },
  'sa.ledger.film_alt': { en: 'Launch film, first second trimmed', fr: 'Film de lancement, première seconde coupée', es: `Película de lanzamiento, primer segundo recortado`, 'pt-br': `Filme de lançamento, primeiro segundo cortado` },
  'sa.vault.title': { en: 'Maison Vesper Vault', fr: 'Coffre Maison Vesper', es: `Bóveda de Maison Vesper`, 'pt-br': `Cofre da Maison Vesper` },
  'sa.vault.filed': { en: '({n} filed)', fr: '({n} classé(s))', es: `({n} archivadas)`, 'pt-br': `({n} arquivadas)` },
  'sa.vault.verified': { en: 'Verified images', fr: 'Images vérifiées', es: `Imágenes verificadas`, 'pt-br': `Imagens verificadas` },
  'sa.vault.empty': { en: 'Nothing verified yet.', fr: 'Rien n\'est encore vérifié.', es: `Todavía no hay nada verificado.`, 'pt-br': `Nada verificado ainda.` },

  'sa.agent.locked': {
    en: '🔒 The Secret Agent is waiting. Finish the lab test first, then ask the Agent to verify your work.',
    fr: '🔒 L\'Agent secret attend. Terminez d\'abord le test du lab, puis demandez à l\'Agent de vérifier votre travail.',
    es: `🔒 El Agente secreto está esperando. Termina primero la prueba del lab y luego pide al Agente que verifique tu trabajo.`,
    'pt-br': `🔒 O Agente Secreto está aguardando. Termine primeiro o teste do lab e depois peça ao Agente que verifique seu trabalho.`
  },
  'sa.agent.no_webgpu': {
    en: `Your browser doesn't support WebGPU, so the in-browser model can't run here (a recent Chrome or Edge can). You can still run offline mode, which calls the same tools from a fixed script instead of a plain-English request to the model.`,
    fr: `Votre navigateur ne prend pas en charge WebGPU : le modèle intégré au navigateur ne peut donc pas s'exécuter ici (un Chrome ou un Edge récent le peut). Vous pouvez toujours utiliser le mode hors ligne, qui appelle les mêmes outils à partir d'un script fixe plutôt que d'une requête en langage courant au modèle.`,
    es: `Tu navegador no admite WebGPU, así que el modelo integrado en el navegador no puede ejecutarse aquí (un Chrome o Edge reciente sí puede). Aun así, puedes usar el modo sin conexión, que llama a las mismas herramientas desde un guion fijo en lugar de una petición en lenguaje sencillo al modelo.`,
    'pt-br': `Seu navegador não oferece suporte a WebGPU, então o modelo no navegador não pode rodar aqui (um Chrome ou Edge recente consegue). Você ainda pode usar o modo offline, que chama as mesmas ferramentas a partir de um roteiro fixo, em vez de um pedido em linguagem simples ao modelo.`
  },
  'sa.agent.button.S1': {
    en: "🕵️ Ask the Secret Agent to find the official images in Maison Vesper's account",
    fr: '🕵️ Demander à l\'Agent secret de retrouver les images officielles dans le compte de Maison Vesper',
    es: `🕵️ Pedir al Agente secreto que encuentre las imágenes oficiales en la cuenta de Maison Vesper`,
    'pt-br': `🕵️ Pedir ao Agente Secreto que encontre as imagens oficiais na conta da Maison Vesper`
  },
  'sa.agent.button.S3': {
    en: '🕵️ Ask the Secret Agent if the watermark is placed',
    fr: '🕵️ Demander à l\'Agent secret si le filigrane est bien posé',
    es: `🕵️ Preguntar al Agente secreto si la marca de agua está colocada`,
    'pt-br': `🕵️ Perguntar ao Agente Secreto se a marca d'água foi colocada`
  },
  'sa.agent.button.S4': {
    en: '🕵️ Ask the Secret Agent to check the official image URLs',
    fr: '🕵️ Demander à l\'Agent secret de vérifier les URL des images officielles',
    es: `🕵️ Pedir al Agente secreto que revise las URL de las imágenes oficiales`,
    'pt-br': `🕵️ Pedir ao Agente Secreto que confira as URLs das imagens oficiais`
  },
  'sa.agent.button.S5': {
    en: '🕵️ Ask the Secret Agent to verify the trim',
    fr: '🕵️ Demander à l\'Agent secret de vérifier la coupe',
    es: `🕵️ Pedir al Agente secreto que verifique el recorte`,
    'pt-br': `🕵️ Pedir ao Agente Secreto que verifique o corte`
  },
  'sa.agent.ask_again': { en: '🔁 Ask the Agent again', fr: '🔁 Redemander à l\'Agent', es: `🔁 Volver a preguntar al Agente`, 'pt-br': `🔁 Perguntar ao Agente novamente` },
  'sa.agent.offline': { en: 'Go offline (tool-driven, no model)', fr: 'Passer hors ligne (piloté par les outils, sans modèle)', es: `Pasar a modo sin conexión (con herramientas, sin modelo)`, 'pt-br': `Ficar offline (guiado por ferramentas, sem modelo)` },
  'sa.agent.loading': { en: 'Asking the Secret Agent...', fr: 'On interroge l\'Agent secret...', es: `Consultando al Agente secreto...`, 'pt-br': `Consultando o Agente Secreto...` },
  'sa.agent.download': {
    en: 'Give me a minute to download a local model...',
    fr: 'Laissez-moi une minute pour télécharger un modèle local...',
    es: `Dame un minuto para descargar un modelo local...`,
    'pt-br': `Dê-me um minuto para baixar um modelo local...`
  },

  // ---- Lab 1: tagging lab -------------------------------------------------
  'sa.tag.files_title': { en: 'Maison Vesper\'s files', fr: 'Les fichiers de Maison Vesper', es: `Los archivos de Maison Vesper`, 'pt-br': `Os arquivos da Maison Vesper` },
  'sa.tag.files_hint': {
    en: 'Select files to queue them for upload. Select again to remove one from the queue.',
    fr: 'Sélectionnez des fichiers pour les mettre en file d\'attente de téléversement. Sélectionnez-les à nouveau pour en retirer un de la file.',
    es: `Selecciona archivos para ponerlos en la cola de carga. Vuelve a seleccionarlos para quitar uno de la cola.`,
    'pt-br': `Selecione arquivos para colocá-los na fila de upload. Selecione de novo para tirar um da fila.`
  },
  'sa.tag.status_official': { en: '🏷️ official', fr: '🏷️ official', es: `🏷️ official`, 'pt-br': `🏷️ official` },
  'sa.tag.status_queued': { en: '⏳ queued', fr: '⏳ en file', es: `⏳ en cola`, 'pt-br': `⏳ na fila` },
  'sa.tag.status_none': { en: 'not queued', fr: 'hors file', es: `fuera de la cola`, 'pt-br': `fora da fila` },
  'sa.tag.preset_title': { en: 'Build the upload preset', fr: 'Créer le preset de téléversement', es: `Crear el preset de carga`, 'pt-br': `Criar o preset de upload` },
  'sa.tag.preset_intro': {
    en: `Instead of tagging files one at a time, Clara sets the tag in an <strong>upload preset</strong>, so every file uploaded through it is tagged the same way, automatically. Configure the preset, then upload the queue through it.`,
    fr: `Au lieu d'étiqueter les fichiers un par un, Clara définit l'étiquette dans un <strong>preset de téléversement</strong> : chaque fichier téléversé par son intermédiaire est étiqueté de la même façon, automatiquement. Configurez le preset, puis téléversez la file d'attente avec.`,
    es: `En lugar de etiquetar los archivos uno por uno, Clara define la etiqueta en un <strong>preset de carga</strong>, de modo que cada archivo que se sube con él se etiqueta igual, de forma automática. Configura el preset y luego sube la cola con él.`,
    'pt-br': `Em vez de etiquetar os arquivos um por um, Clara define a tag em um <strong>preset de upload</strong>, de modo que todo arquivo enviado por ele seja etiquetado da mesma forma, automaticamente. Configure o preset e depois envie a fila por ele.`
  },
  'sa.tag.preset_name': { en: 'Preset name', fr: 'Nom du preset', es: `Nombre del preset`, 'pt-br': `Nome do preset` },
  'sa.tag.signing_mode': { en: 'Signing mode', fr: 'Mode de signature', es: `Modo de firma`, 'pt-br': `Modo de assinatura` },
  'sa.tag.unsigned': { en: 'Unsigned', fr: 'Non signé', es: `Sin firmar`, 'pt-br': `Não assinado` },
  'sa.tag.signed': { en: 'Signed', fr: 'Signé', es: `Firmado`, 'pt-br': `Assinado` },
  'sa.tag.tags': { en: 'Tags', fr: 'Étiquettes', es: `Etiquetas`, 'pt-br': `Tags` },
  'sa.tag.tags_placeholder': { en: 'comma-separated', fr: 'séparées par des virgules', es: `separadas por comas`, 'pt-br': `separadas por vírgula` },
  'sa.tag.upload_button': { en: '⬆️ Upload the queue through the preset', fr: '⬆️ Téléverser la file d\'attente via le preset', es: `⬆️ Subir la cola con el preset`, 'pt-br': `⬆️ Enviar a fila pelo preset` },
  'sa.tag.queued_count': { en: '{n} queued', fr: '{n} en file', es: `{n} en cola`, 'pt-br': `{n} na fila` },
  'sa.tag.check_button': { en: '✅ Check my tags', fr: '✅ Vérifier mes étiquettes', es: `✅ Revisar mis etiquetas`, 'pt-br': `✅ Conferir minhas tags` },
  'sa.tag.msg_empty_queue': { en: 'The queue is empty. Select some files first.', fr: 'La file d\'attente est vide. Sélectionnez d\'abord quelques fichiers.', es: `La cola está vacía. Selecciona primero algunos archivos.`, 'pt-br': `A fila está vazia. Selecione alguns arquivos primeiro.` },
  'sa.tag.msg_refused': {
    en: 'Refused. An unsigned preset can be used by anyone who knows its name, so a stranger could upload a fake and have it stamped "official". Switch the preset to signed.',
    fr: 'Refusé. Un preset non signé peut être utilisé par quiconque en connaît le nom : un inconnu pourrait téléverser un faux et le faire estampiller « official ». Passez le preset en mode signé.',
    es: `Rechazado. Un preset sin firmar puede usarlo cualquiera que conozca su nombre, así que un desconocido podría subir una falsificación y hacer que se estampe como «official». Cambia el preset a firmado.`,
    'pt-br': `Recusado. Um preset não assinado pode ser usado por qualquer pessoa que saiba o nome dele, então um desconhecido poderia enviar uma falsificação e fazê-la ser carimbada como "official". Mude o preset para assinado.`
  },
  'sa.tag.msg_uploaded_untagged': {
    en: '{n} files uploaded, tagged "{tags}". None carry the official tag the Agent looks for.',
    fr: '{n} fichiers téléversés, étiquetés « {tags} ». Aucun ne porte l\'étiquette official que recherche l\'Agent.',
    es: `{n} archivos subidos, etiquetados como «{tags}». Ninguno lleva la etiqueta official que busca el Agente.`,
    'pt-br': `{n} arquivos enviados, com as tags "{tags}". Nenhum leva a tag official que o Agente procura.`
  },
  'sa.tag.msg_nothing': { en: 'nothing', fr: 'rien', es: `nada`, 'pt-br': `nenhuma` },
  'sa.tag.msg_uploaded_ok': {
    en: '{n} files uploaded through signed preset "{name}" and tagged official.',
    fr: '{n} fichiers téléversés via le preset signé « {name} » et étiquetés official.',
    es: `{n} archivos subidos con el preset firmado «{name}» y etiquetados como official.`,
    'pt-br': `{n} arquivos enviados pelo preset assinado "{name}" e etiquetados como official.`
  },
  'sa.tag.msg_count_one': {
    en: '1 asset tagged official. Now ask the Agent to find it in the account.',
    fr: '1 visuel étiqueté official. Demandez maintenant à l\'Agent de le retrouver dans le compte.',
    es: `1 recurso etiquetado como official. Ahora pide al Agente que lo encuentre en la cuenta.`,
    'pt-br': `1 material etiquetado como official. Agora peça ao Agente que o encontre na conta.`
  },
  'sa.tag.msg_count_many': {
    en: '{n} assets tagged official. Now ask the Agent to find them in the account.',
    fr: '{n} visuels étiquetés official. Demandez maintenant à l\'Agent de les retrouver dans le compte.',
    es: `{n} recursos etiquetados como official. Ahora pide al Agente que los encuentre en la cuenta.`,
    'pt-br': `{n} materiais etiquetados como official. Agora peça ao Agente que os encontre na conta.`
  },
  'sa.tag.msg_none_tagged': {
    en: 'Nothing is tagged official yet. Upload the queue through a preset that tags it.',
    fr: 'Rien n\'est encore étiqueté official. Téléversez la file d\'attente via un preset qui pose l\'étiquette.',
    es: `Todavía no hay nada etiquetado como official. Sube la cola con un preset que ponga la etiqueta.`,
    'pt-br': `Nada está etiquetado como official ainda. Envie a fila por um preset que aplique a tag.`
  },

  // ---- Lab 2: fetch domains lab -------------------------------------------
  'sa.fetch.fakes_title': { en: 'Fakes still in the Maison\'s account', fr: 'Faux encore présents sur le compte de la Maison', es: `Falsificaciones que aún siguen en la cuenta de la Maison`, 'pt-br': `Falsificações ainda na conta da Maison` },
  'sa.fetch.cleared': { en: '✓ Cleared out', fr: '✓ Supprimés', es: `✓ Eliminadas`, 'pt-br': `✓ Removidas` },
  'sa.fetch.delete': { en: '🗑 Delete the fakes', fr: '🗑 Supprimer les faux', es: `🗑 Eliminar las falsificaciones`, 'pt-br': `🗑 Excluir as falsificações` },
  'sa.fetch.lock_first': { en: 'Lock fetch first, or they come straight back.', fr: 'Verrouillez d\'abord le fetch, sinon ils reviennent aussitôt.', es: `Bloquea primero el fetch, o volverán de inmediato.`, 'pt-br': `Bloqueie o fetch primeiro, ou elas voltam na hora.` },
  'sa.fetch.domains_title': { en: 'Allowed fetch domains (one per line)', fr: 'Domaines de fetch autorisés (un par ligne)', es: `Dominios de fetch permitidos (uno por línea)`, 'pt-br': `Domínios de fetch permitidos (um por linha)` },
  'sa.fetch.domains_hint': {
    en: 'While the list is empty, every domain is allowed. Once it has entries, any other domain is refused.',
    fr: 'Tant que la liste est vide, tous les domaines sont autorisés. Dès qu\'elle contient des entrées, tout autre domaine est refusé.',
    es: `Mientras la lista esté vacía, se permiten todos los dominios. En cuanto tenga entradas, cualquier otro dominio se rechaza.`,
    'pt-br': `Enquanto a lista estiver vazia, todos os domínios são permitidos. Assim que ela tiver entradas, qualquer outro domínio é recusado.`
  },
  'sa.fetch.restricted': { en: 'Restricted image types:', fr: 'Types d\'images restreints :', es: `Tipos de imagen restringidos:`, 'pt-br': `Tipos de imagem restritos:` },
  'sa.fetch.fetched_url': { en: 'Fetched URL', fr: 'URL récupérée (Fetched URL)', es: `URL recuperada (Fetched URL)`, 'pt-br': `URL buscada (Fetched URL)` },
  'sa.fetch.fetch_off': { en: 'Switches fetch off completely, for every domain.', fr: 'Désactive complètement le fetch, pour tous les domaines.', es: `Desactiva el fetch por completo, para todos los dominios.`, 'pt-br': `Desliga o fetch por completo, para todos os domínios.` },
  'sa.fetch.save': { en: '💾 Save and replay the requests', fr: '💾 Enregistrer et rejouer les requêtes', es: `💾 Guardar y repetir las solicitudes`, 'pt-br': `💾 Salvar e reexecutar as requisições` },
  'sa.fetch.msg_locked': { en: 'Locked. Now delete the fakes.', fr: 'Verrouillé. Supprimez maintenant les faux.', es: `Bloqueado. Ahora elimina las falsificaciones.`, 'pt-br': `Bloqueado. Agora exclua as falsificações.` },
  'sa.fetch.msg_done': { en: 'Locked and cleared. On to the next task.', fr: 'Verrouillé et nettoyé. Passons à la tâche suivante.', es: `Bloqueado y limpio. Pasemos a la siguiente tarea.`, 'pt-br': `Bloqueado e limpo. Vamos à próxima tarefa.` },

  // ---- Lab 3: signature lab -----------------------------------------------
  'sa.sign.console_title': { en: 'Console · Settings · Security', fr: 'Console · Paramètres · Sécurité', es: `Consola · Configuración · Seguridad`, 'pt-br': `Console · Configurações · Segurança` },
  'sa.sign.strict': { en: 'Strict transformations', fr: 'Transformations strictes', es: `Transformaciones estrictas`, 'pt-br': `Transformações estritas` },
  'sa.sign.strict_hint': {
    en: '(only eager, allowed or signed transformations can be created)',
    fr: '(seules les transformations eager, autorisées ou signées peuvent être créées)',
    es: `(solo se pueden crear transformaciones eager, permitidas o firmadas)`,
    'pt-br': `(somente transformações eager, permitidas ou assinadas podem ser criadas)`
  },
  'sa.sign.sign_title': { en: 'Sign the Maison\'s own URL', fr: 'Signer l\'URL de la Maison', es: `Firmar la URL de la Maison`, 'pt-br': `Assinar a URL da própria Maison` },
  'sa.sign.secret': { en: ' + secret', fr: ' + secret', es: ` + secreto`, 'pt-br': ` + segredo` },
  'sa.sign.sign_button': { en: '✍️ Sign the URL', fr: '✍️ Signer l\'URL', es: `✍️ Firmar la URL`, 'pt-br': `✍️ Assinar a URL` },
  'sa.sign.preview_alt': { en: 'Preview of the signed image', fr: 'Aperçu de l\'image signée', es: `Vista previa de la imagen firmada`, 'pt-br': `Prévia da imagem assinada` },
  'sa.sign.msg_signed': {
    en: 'Signed. Now ask the Agent to try adding its own parameters to the URL.',
    fr: 'Signée. Demandez maintenant à l\'Agent d\'essayer d\'ajouter ses propres paramètres à l\'URL.',
    es: `Firmada. Ahora pide al Agente que intente añadir sus propios parámetros a la URL.`,
    'pt-br': `Assinada. Agora peça ao Agente que tente adicionar seus próprios parâmetros à URL.`
  },

  // ---- Sandbox quizzes (Lab 4 and Lab 5) ------------------------------------
  'sa.sandbox.lab4.question': {
    en: 'Add a watermark to the official watch image. Which transformation lays the Maison Vesper watermark over the watch?',
    fr: 'Ajoutez un filigrane à l\'image officielle de la montre. Quelle transformation pose le filigrane Maison Vesper sur la montre ?',
    es: `Añade una marca de agua a la imagen oficial del reloj. ¿Qué transformación coloca la marca de agua de Maison Vesper sobre el reloj?`,
    'pt-br': `Adicione uma marca d'água à imagem oficial do relógio. Qual transformação coloca a marca d'água da Maison Vesper sobre o relógio?`
  },
  'sa.sandbox.lab4.success': {
    en: 'Correct. l_ names the watermark by its public ID, c_scale sizes it, fl_layer_apply puts it on the watch, and g_south_east with x_ and y_ position it. The new image is built from the official original and pinned to a version.',
    fr: 'Exact. l_ désigne le filigrane par son identifiant public, c_scale le redimensionne, fl_layer_apply le pose sur la montre, et g_south_east avec x_ et y_ le positionnent. La nouvelle image est construite à partir de l\'original officiel et épinglée à une version.',
    es: `Correcto. l_ nombra la marca de agua por su ID público, c_scale la redimensiona, fl_layer_apply la coloca sobre el reloj, y g_south_east con x_ e y_ la posicionan. La nueva imagen se construye a partir del original oficial y queda fijada a una versión.`,
    'pt-br': `Correto. l_ nomeia a marca d'água pelo ID público, c_scale a redimensiona, fl_layer_apply a coloca sobre o relógio, e g_south_east com x_ e y_ a posicionam. A nova imagem é criada a partir do original oficial e fixada em uma versão.`
  },
  'sa.sandbox.lab5.question': {
    en: 'The first second of the film is a stray, off-brand cover image. Which transformation delivers the film without it?',
    fr: 'La première seconde du film est une image de couverture parasite, hors charte. Quelle transformation livre le film sans elle ?',
    es: `El primer segundo de la película es una imagen de portada perdida, fuera de la marca. ¿Qué transformación entrega la película sin ella?`,
    'pt-br': `O primeiro segundo do filme é uma imagem de capa perdida, fora da marca. Qual transformação entrega o filme sem ela?`
  },
  'sa.sandbox.lab5.success': {
    en: 'Correct. so_ sets where delivery starts, so so_1 skips the first second. The master film is never cut, only what gets delivered.',
    fr: 'Exact. so_ définit le moment où la livraison commence : so_1 saute donc la première seconde. Le film original n\'est jamais coupé, seule la version livrée l\'est.',
    es: `Correcto. so_ define dónde empieza la entrega, así que so_1 omite el primer segundo. La película original nunca se corta, solo lo que se entrega.`,
    'pt-br': `Correto. so_ define onde a entrega começa, então so_1 pula o primeiro segundo. O filme original nunca é cortado, apenas o que é entregue.`
  },
  'sa.sandbox.result.lab4': {
    en: 'Maison Vesper watermark laid over the official watch image',
    fr: 'Filigrane Maison Vesper posé sur l\'image officielle de la montre',
    es: `Marca de agua de Maison Vesper colocada sobre la imagen oficial del reloj`,
    'pt-br': `Marca d'água da Maison Vesper colocada sobre a imagem oficial do relógio`
  },
  'sa.sandbox.result.lab5': {
    en: 'stray cover image trimmed from the first second of the film',
    fr: 'image de couverture parasite retirée de la première seconde du film',
    es: `imagen de portada perdida recortada del primer segundo de la película`,
    'pt-br': `imagem de capa perdida cortada do primeiro segundo do filme`
  },
  'sa.sandbox.test_title': { en: '{lab} Test:', fr: 'Test du {lab} :', es: `Prueba del {lab}:`, 'pt-br': `Teste do {lab}:` },
  'sa.sandbox.back_showroom': { en: 'Back to the showroom', fr: 'Retour au showroom', es: `Volver al showroom`, 'pt-br': `Voltar ao showroom` },
  'sa.sandbox.to_dossier': { en: 'On to the dossier', fr: 'Place au dossier', es: `Pasar al expediente`, 'pt-br': `Seguir para o dossiê` }
};
