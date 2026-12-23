// 126 curated, hilarious, party-safe bilingual (EN/FR) "Most Likely To" prompts
// Packs: 'family' (Wholesome/Family), 'chaos' (Party Chaos), 'deep' (Spicy/Honest)

const RECENT_KEY = 'hotseat_recent_prompts_v1';

export const PACK_META = {
  all: { id: 'all', emoji: '🔥', en: 'All Packs', fr: 'Tous les Packs' },
  family: { id: 'family', emoji: '☀️', en: 'Wholesome', fr: 'Famille' },
  chaos: { id: 'chaos', emoji: '🎉', en: 'Party Chaos', fr: 'Chaos Soirée' },
  deep: { id: 'deep', emoji: '🌶️', en: 'Spicy / Honest', fr: 'Piquant / Honnête' },
};

export const PROMPTS = [
  // ===================== FAMILY / WHOLESOME (42) =====================
  {
    id: 'fam-01',
    pack: 'family',
    en: 'Who is most likely to cry during a Pixar movie?',
    fr: 'Qui est le plus susceptible de pleurer devant un film Pixar ?',
  },
  {
    id: 'fam-02',
    pack: 'family',
    en: 'Who is most likely to adopt 7 stray cats?',
    fr: 'Qui est le plus susceptible d’adopter 7 chats errants ?',
  },
  {
    id: 'fam-03',
    pack: 'family',
    en: 'Who is most likely to forget why they walked into a room?',
    fr: 'Qui est le plus susceptible d’oublier pourquoi il/elle est entré(e) dans une pièce ?',
  },
  {
    id: 'fam-04',
    pack: 'family',
    en: 'Who is most likely to become a famous chef?',
    fr: 'Qui est le plus susceptible de devenir un chef célèbre ?',
  },
  {
    id: 'fam-05',
    pack: 'family',
    en: 'Who is most likely to arrive 30 minutes early to everything?',
    fr: 'Qui est le plus susceptible d’arriver 30 minutes en avance partout ?',
  },
  {
    id: 'fam-06',
    pack: 'family',
    en: 'Who is most likely to survive a zombie apocalypse?',
    fr: 'Qui est le plus susceptible de survivre à une apocalypse zombie ?',
  },
  {
    id: 'fam-07',
    pack: 'family',
    en: 'Who is most likely to win a reality TV competition?',
    fr: 'Qui est le plus susceptible de gagner une émission de télé-réalité ?',
  },
  {
    id: 'fam-08',
    pack: 'family',
    en: 'Who is most likely to talk to animals as if they understand every word?',
    fr: 'Qui est le plus susceptible de parler aux animaux comme s’ils comprenaient tout ?',
  },
  {
    id: 'fam-09',
    pack: 'family',
    en: 'Who is most likely to accidentally burn water while cooking?',
    fr: 'Qui est le plus susceptible de faire brûler de l’eau en cuisinant ?',
  },
  {
    id: 'fam-10',
    pack: 'family',
    en: 'Who is most likely to start a board game and read the entire rulebook out loud?',
    fr: 'Qui est le plus susceptible de lire tout le livret de règles d’un jeu de société à voix haute ?',
  },
  {
    id: 'fam-11',
    pack: 'family',
    en: 'Who is most likely to pack 14 outfits for a 2-day trip?',
    fr: 'Qui est le plus susceptible de prendre 14 tenues pour un voyage de 2 jours ?',
  },
  {
    id: 'fam-12',
    pack: 'family',
    en: 'Who is most likely to get lost even while using Google Maps?',
    fr: 'Qui est le plus susceptible de se perdre même avec Google Maps ?',
  },
  {
    id: 'fam-13',
    pack: 'family',
    en: 'Who is most likely to still have 47 unread tabs open on their phone?',
    fr: 'Qui est le plus susceptible d’avoir 47 onglets ouverts sur son téléphone ?',
  },
  {
    id: 'fam-14',
    pack: 'family',
    en: 'Who is most likely to bring snacks for the entire group everywhere they go?',
    fr: 'Qui est le plus susceptible d’apporter des snacks pour tout le groupe partout ?',
  },
  {
    id: 'fam-15',
    pack: 'family',
    en: 'Who is most likely to win a trivia night single-handedly?',
    fr: 'Qui est le plus susceptible de gagner un quiz de culture générale tout seul ?',
  },
  {
    id: 'fam-16',
    pack: 'family',
    en: 'Who is most likely to fall asleep during a movie within 10 minutes?',
    fr: 'Qui est le plus susceptible de s’endormir dans les 10 premières minutes d’un film ?',
  },
  {
    id: 'fam-17',
    pack: 'family',
    en: 'Who is most likely to accidentally wave back at someone waving at the person behind them?',
    fr: 'Qui est le plus susceptible de répondre à un coucou destiné à la personne derrière ?',
  },
  {
    id: 'fam-18',
    pack: 'family',
    en: 'Who is most likely to become a billionaire from a weird invention?',
    fr: 'Qui est le plus susceptible de devenir milliardaire grâce à une invention bizarre ?',
  },
  {
    id: 'fam-19',
    pack: 'family',
    en: 'Who is most likely to keep a houseplant alive for 20 years?',
    fr: 'Qui est le plus susceptible de garder une plante verte en vie pendant 20 ans ?',
  },
  {
    id: 'fam-20',
    pack: 'family',
    en: 'Who is most likely to kill a cactus?',
    fr: 'Qui est le plus susceptible de faire mourir un cactus ?',
  },
  {
    id: 'fam-21',
    pack: 'family',
    en: 'Who is most likely to sing at the top of their lungs in the car?',
    fr: 'Qui est le plus susceptible de chanter à tue-tête en voiture ?',
  },
  {
    id: 'fam-22',
    pack: 'family',
    en: 'Who is most likely to apologize to a piece of furniture after bumping into it?',
    fr: 'Qui est le plus susceptible de s’excuser auprès d’un meuble après l’avoir cogné ?',
  },
  {
    id: 'fam-23',
    pack: 'family',
    en: 'Who is most likely to move to a tropical island and never come back?',
    fr: 'Qui est le plus susceptible de partir vivre sur une île tropicale sans jamais revenir ?',
  },
  {
    id: 'fam-24',
    pack: 'family',
    en: 'Who is most likely to finish a 1000-piece puzzle in one sitting?',
    fr: 'Qui est le plus susceptible de finir un puzzle de 1000 pièces d’une traite ?',
  },
  {
    id: 'fam-25',
    pack: 'family',
    en: 'Who is most likely to remember everyone’s birthday without a calendar?',
    fr: 'Qui est le plus susceptible de retenir l’anniversaire de tout le monde sans calendrier ?',
  },
  {
    id: 'fam-26',
    pack: 'family',
    en: 'Who is most likely to spend 20 minutes choosing what to watch and then watch nothing?',
    fr: 'Qui est le plus susceptible de choisir un film pendant 20 minutes pour finir par ne rien regarder ?',
  },
  {
    id: 'fam-27',
    pack: 'family',
    en: 'Who is most likely to become mayor of their hometown?',
    fr: 'Qui est le plus susceptible de devenir maire de sa ville natale ?',
  },
  {
    id: 'fam-28',
    pack: 'family',
    en: 'Who is most likely to get overly competitive at Monopoly?',
    fr: 'Qui est le plus susceptible de devenir beaucoup trop compétitif au Monopoly ?',
  },
  {
    id: 'fam-29',
    pack: 'family',
    en: 'Who is most likely to leave their phone at 3% battery all day?',
    fr: 'Qui est le plus susceptible de laisser son téléphone à 3 % de batterie toute la journée ?',
  },
  {
    id: 'fam-30',
    pack: 'family',
    en: 'Who is most likely to laugh at their own joke before finishing it?',
    fr: 'Qui est le plus susceptible de rire à sa propre blague avant même de la finir ?',
  },
  {
    id: 'fam-31',
    pack: 'family',
    en: 'Who is most likely to win an Olympic medal in a completely obscure sport?',
    fr: 'Qui est le plus susceptible de gagner une médaille olympique dans un sport inconnu ?',
  },
  {
    id: 'fam-32',
    pack: 'family',
    en: 'Who is most likely to start a podcast nobody asked for?',
    fr: 'Qui est le plus susceptible de lancer un podcast que personne n’a demandé ?',
  },
  {
    id: 'fam-33',
    pack: 'family',
    en: 'Who is most likely to befriend the waiter at every restaurant?',
    fr: 'Qui est le plus susceptible de devenir ami avec le serveur dans chaque restaurant ?',
  },
  {
    id: 'fam-34',
    pack: 'family',
    en: 'Who is most likely to say "you too!" when the waiter says "enjoy your meal"?',
    fr: 'Qui est le plus susceptible de répondre « merci, vous aussi ! » quand le serveur dit « bon appétit » ?',
  },
  {
    id: 'fam-35',
    pack: 'family',
    en: 'Who is most likely to have a secret stash of chocolate hidden at home?',
    fr: 'Qui est le plus susceptible d’avoir une cachette secrète de chocolat à la maison ?',
  },
  {
    id: 'fam-36',
    pack: 'family',
    en: 'Who is most likely to travel the world with only a tiny backpack?',
    fr: 'Qui est le plus susceptible de faire le tour du monde avec un minuscule sac à dos ?',
  },
  {
    id: 'fam-37',
    pack: 'family',
    en: 'Who is most likely to accidentally wear their shirt inside out all day?',
    fr: 'Qui est le plus susceptible de porter son t-shirt à l’envers toute la journée sans s’en rendre compte ?',
  },
  {
    id: 'fam-38',
    pack: 'family',
    en: 'Who is most likely to write a bestselling novel?',
    fr: 'Qui est le plus susceptible d’écrire un roman best-seller ?',
  },
  {
    id: 'fam-39',
    pack: 'family',
    en: 'Who is most likely to adopt a weird new hobby every single month?',
    fr: 'Qui est le plus susceptible de commencer une nouvelle passion bizarre chaque mois ?',
  },
  {
    id: 'fam-40',
    pack: 'family',
    en: 'Who is most likely to organize the entire group vacation down to the minute?',
    fr: 'Qui est le plus susceptible d’organiser les vacances du groupe à la minute près ?',
  },
  {
    id: 'fam-41',
    pack: 'family',
    en: 'Who is most likely to spend a whole afternoon petting dogs at the park?',
    fr: 'Qui est le plus susceptible de passer tout un après-midi à caresser des chiens au parc ?',
  },
  {
    id: 'fam-42',
    pack: 'family',
    en: 'Who is most likely to be the first one on the dance floor at a wedding?',
    fr: 'Qui est le plus susceptible d’être le premier sur la piste de danse à un mariage ?',
  },

  // ===================== PARTY CHAOS (42) =====================
  {
    id: 'chs-01',
    pack: 'chaos',
    en: 'Who is most likely to accidentally join a cult?',
    fr: 'Qui est le plus susceptible de rejoindre une secte par accident ?',
  },
  {
    id: 'chs-02',
    pack: 'chaos',
    en: 'Who is most likely to disappear at a party and return with 3 new best friends?',
    fr: 'Qui est le plus susceptible de disparaître en soirée et revenir avec 3 nouveaux meilleurs amis ?',
  },
  {
    id: 'chs-03',
    pack: 'chaos',
    en: 'Who is most likely to get banned from a buffet for eating too much?',
    fr: 'Qui est le plus susceptible d’être banni d’un buffet à volonté pour avoir trop mangé ?',
  },
  {
    id: 'chs-04',
    pack: 'chaos',
    en: 'Who is most likely to go viral on TikTok for something completely embarrassing?',
    fr: 'Qui est le plus susceptible de devenir viral sur TikTok pour un truc ultra gênant ?',
  },
  {
    id: 'chs-05',
    pack: 'chaos',
    en: 'Who is most likely to lose their phone while holding it in their hand?',
    fr: 'Qui est le plus susceptible de chercher son téléphone alors qu’il est dans sa main ?',
  },
  {
    id: 'chs-06',
    pack: 'chaos',
    en: 'Who is most likely to order the weirdest thing on the menu just to see what happens?',
    fr: 'Qui est le plus susceptible de commander le plat le plus bizarre du menu juste pour voir ?',
  },
  {
    id: 'chs-07',
    pack: 'chaos',
    en: 'Who is most likely to show up to a casual hangout overdressed like it’s the Met Gala?',
    fr: 'Qui est le plus susceptible d’arriver à une soirée chill habillé comme au Met Gala ?',
  },
  {
    id: 'chs-08',
    pack: 'chaos',
    en: 'Who is most likely to accidentally send a screenshot to the exact person they were talking about?',
    fr: 'Qui est le plus susceptible d’envoyer une capture d’écran à la personne même dont il/elle parlait ?',
  },
  {
    id: 'chs-09',
    pack: 'chaos',
    en: 'Who is most likely to get locked out of their own house in pajamas?',
    fr: 'Qui est le plus susceptible de s’enfermer dehors en pyjama ?',
  },
  {
    id: 'chs-10',
    pack: 'chaos',
    en: 'Who is most likely to miss a flight because they were buying snacks at the airport?',
    fr: 'Qui est le plus susceptible de rater son avion parce qu’il/elle achetait des snacks ?',
  },
  {
    id: 'chs-11',
    pack: 'chaos',
    en: 'Who is most likely to start a karaoke night at 2 AM on a Tuesday?',
    fr: 'Qui est le plus susceptible de lancer un karaoké à 2h du matin un mardi ?',
  },
  {
    id: 'chs-12',
    pack: 'chaos',
    en: 'Who is most likely to get into an argument with a GPS voice?',
    fr: 'Qui est le plus susceptible de s’engueuler avec la voix du GPS ?',
  },
  {
    id: 'chs-13',
    pack: 'chaos',
    en: 'Who is most likely to spend $200 on an impulse purchase at 3 AM?',
    fr: 'Qui est le plus susceptible de dépenser 200 € dans un achat impulsif à 3h du matin ?',
  },
  {
    id: 'chs-14',
    pack: 'chaos',
    en: 'Who is most likely to accidentally trigger a fire alarm while making toast?',
    fr: 'Qui est le plus susceptible de déclencher l’alarme incendie en faisant griller du pain ?',
  },
  {
    id: 'chs-15',
    pack: 'chaos',
    en: 'Who is most likely to be the first to die in a horror movie because they went to "check out that noise"?',
    fr: 'Qui est le plus susceptible de mourir en premier dans un film d’horreur en allant « voir d’où vient ce bruit » ?',
  },
  {
    id: 'chs-16',
    pack: 'chaos',
    en: 'Who is most likely to end up on stage at a concert somehow?',
    fr: 'Qui est le plus susceptible de finir sur scène pendant un concert sans qu’on sache comment ?',
  },
  {
    id: 'chs-17',
    pack: 'chaos',
    en: 'Who is most likely to challenge a seagull for their fries?',
    fr: 'Qui est le plus susceptible de se battre avec une mouette pour ses frites ?',
  },
  {
    id: 'chs-18',
    pack: 'chaos',
    en: 'Who is most likely to pull an Irish goodbye and vanish without saying bye?',
    fr: 'Qui est le plus susceptible de filer à l’anglaise sans dire au revoir ?',
  },
  {
    id: 'chs-19',
    pack: 'chaos',
    en: 'Who is most likely to break something expensive in a store and pretend it was already like that?',
    fr: 'Qui est le plus susceptible de casser un truc cher en magasin et faire comme si de rien n’était ?',
  },
  {
    id: 'chs-20',
    pack: 'chaos',
    en: 'Who is most likely to get a terrible tattoo on a dare?',
    fr: 'Qui est le plus susceptible de se faire un tatouage horrible sur un pari ?',
  },
  {
    id: 'chs-21',
    pack: 'chaos',
    en: 'Who is most likely to hijack the aux cord and play a 2000s guilty pleasure?',
    fr: 'Qui est le plus susceptible de voler la musique pour mettre un plaisir coupable des années 2000 ?',
  },
  {
    id: 'chs-22',
    pack: 'chaos',
    en: 'Who is most likely to say "I’m 5 minutes away" while still in the shower?',
    fr: 'Qui est le plus susceptible de dire « j’arrive dans 5 minutes » alors qu’il/elle est encore sous la douche ?',
  },
  {
    id: 'chs-23',
    pack: 'chaos',
    en: 'Who is most likely to start a conspiracy theory and actually convince half the room?',
    fr: 'Qui est le plus susceptible d’inventer une théorie du complot et de convaincre la moitié de la salle ?',
  },
  {
    id: 'chs-24',
    pack: 'chaos',
    en: 'Who is most likely to trip over absolutely nothing on a flat floor?',
    fr: 'Qui est le plus susceptible de trébucher sur absolument rien sur un sol tout plat ?',
  },
  {
    id: 'chs-25',
    pack: 'chaos',
    en: 'Who is most likely to book a spontaneous flight to another country tonight?',
    fr: 'Qui est le plus susceptible de réserver un vol spontané pour un autre pays ce soir ?',
  },
  {
    id: 'chs-26',
    pack: 'chaos',
    en: 'Who is most likely to try to pet a wild raccoon?',
    fr: 'Qui est le plus susceptible d’essayer de caresser un raton laveur sauvage ?',
  },
  {
    id: 'chs-27',
    pack: 'chaos',
    en: 'Who is most likely to accidentally reply-all to a company-wide email?',
    fr: 'Qui est le plus susceptible de faire « Répondre à tous » par erreur sur un mail d’entreprise ?',
  },
  {
    id: 'chs-28',
    pack: 'chaos',
    en: 'Who is most likely to win the lottery and lose the ticket?',
    fr: 'Qui est le plus susceptible de gagner au loto et de perdre le ticket ?',
  },
  {
    id: 'chs-29',
    pack: 'chaos',
    en: 'Who is most likely to turn a 1-hour hangout into an all-nighter?',
    fr: 'Qui est le plus susceptible de transformer un verre d’une heure en nuit blanche ?',
  },
  {
    id: 'chs-30',
    pack: 'chaos',
    en: 'Who is most likely to fake a foreign accent for an entire evening?',
    fr: 'Qui est le plus susceptible de simuler un accent étranger pendant toute une soirée ?',
  },
  {
    id: 'chs-31',
    pack: 'chaos',
    en: 'Who is most likely to try assembling IKEA furniture without looking at the instructions?',
    fr: 'Qui est le plus susceptible de monter un meuble IKEA sans regarder la notice ?',
  },
  {
    id: 'chs-32',
    pack: 'chaos',
    en: 'Who is most likely to accidentally start a food fight?',
    fr: 'Qui est le plus susceptible de déclencher une bataille de nourriture par accident ?',
  },
  {
    id: 'chs-33',
    pack: 'chaos',
    en: 'Who is most likely to forget where they parked their car for over an hour?',
    fr: 'Qui est le plus susceptible d’oublier où il/elle a garé sa voiture pendant plus d’une heure ?',
  },
  {
    id: 'chs-34',
    pack: 'chaos',
    en: 'Who is most likely to sneak into a VIP section and actually pull it off?',
    fr: 'Qui est le plus susceptible de s’infiltrer en carré VIP et de réussir son coup ?',
  },
  {
    id: 'chs-35',
    pack: 'chaos',
    en: 'Who is most likely to eat food off the floor using the "5-second rule"?',
    fr: 'Qui est le plus susceptible de manger un truc tombé par terre grâce à la « règle des 5 secondes » ?',
  },
  {
    id: 'chs-36',
    pack: 'chaos',
    en: 'Who is most likely to challenge a stranger to an arm-wrestling match?',
    fr: 'Qui est le plus susceptible de défier un inconnu au bras de fer ?',
  },
  {
    id: 'chs-37',
    pack: 'chaos',
    en: 'Who is most likely to leave a 4-minute voice note that could have been a 3-word text?',
    fr: 'Qui est le plus susceptible d’envoyer un vocal de 4 minutes pour dire quelque chose en 3 mots ?',
  },
  {
    id: 'chs-38',
    pack: 'chaos',
    en: 'Who is most likely to get stuck on a children’s playground slide?',
    fr: 'Qui est le plus susceptible de rester coincé dans un toboggan pour enfants ?',
  },
  {
    id: 'chs-39',
    pack: 'chaos',
    en: 'Who is most likely to survive solely on iced coffee and vibes?',
    fr: 'Qui est le plus susceptible de survivre uniquement au café glacé et à la bonne humeur ?',
  },
  {
    id: 'chs-40',
    pack: 'chaos',
    en: 'Who is most likely to accidentally adopt someone else’s suitcase at the airport?',
    fr: 'Qui est le plus susceptible de prendre la valise de quelqu’un d’autre à l’aéroport ?',
  },
  {
    id: 'chs-41',
    pack: 'chaos',
    en: 'Who is most likely to start dancing in the middle of a grocery store aisle?',
    fr: 'Qui est le plus susceptible de se mettre à danser au milieu d’un rayon de supermarché ?',
  },
  {
    id: 'chs-42',
    pack: 'chaos',
    en: 'Who is most likely to get kicked out of an escape room for breaking a prop?',
    fr: 'Qui est le plus susceptible de se faire virer d’un escape game pour avoir cassé un objet ?',
  },

  // ===================== SPICY / HONEST (42) =====================
  {
    id: 'dep-01',
    pack: 'deep',
    en: 'Who is most likely to read a text and mentally reply, then forget for 4 days?',
    fr: 'Qui est le plus susceptible de lire un message, y répondre dans sa tête et oublier pendant 4 jours ?',
  },
  {
    id: 'dep-02',
    pack: 'deep',
    en: 'Who is most likely to stalk someone’s Instagram all the way back to 2016?',
    fr: 'Qui est le plus susceptible de stalker l’Instagram de quelqu’un jusqu’en 2016 ?',
  },
  {
    id: 'dep-03',
    pack: 'deep',
    en: 'Who is most likely to give amazing advice and then never follow it themselves?',
    fr: 'Qui est le plus susceptible de donner d’excellents conseils sans jamais les suivre ?',
  },
  {
    id: 'dep-04',
    pack: 'deep',
    en: 'Who is most likely to pretend they didn’t see someone they know in public?',
    fr: 'Qui est le plus susceptible de faire semblant de ne pas avoir vu une connaissance dans la rue ?',
  },
  {
    id: 'dep-05',
    pack: 'deep',
    en: 'Who is most likely to keep a secret to the grave?',
    fr: 'Qui est le plus susceptible de garder un secret jusqu’à la tombe ?',
  },
  {
    id: 'dep-06',
    pack: 'deep',
    en: 'Who is most likely to spill a secret within 10 minutes of being told?',
    fr: 'Qui est le plus susceptible de révéler un secret moins de 10 minutes après l’avoir appris ?',
  },
  {
    id: 'dep-07',
    pack: 'deep',
    en: 'Who is most likely to hold a petty grudge for 5 years?',
    fr: 'Qui est le plus susceptible de garder une petite rancune pendant 5 ans ?',
  },
  {
    id: 'dep-08',
    pack: 'deep',
    en: 'Who is most likely to cancel plans at the last minute just to stay in bed?',
    fr: 'Qui est le plus susceptible d’annuler un plan à la dernière minute juste pour rester au lit ?',
  },
  {
    id: 'dep-09',
    pack: 'deep',
    en: 'Who is most likely to fall in love after one really good conversation?',
    fr: 'Qui est le plus susceptible de tomber amoureux après une seule très bonne conversation ?',
  },
  {
    id: 'dep-10',
    pack: 'deep',
    en: 'Who is most likely to dramatically rehearse an argument in the shower?',
    fr: 'Qui est le plus susceptible de répéter une dispute dramatique sous la douche ?',
  },
  {
    id: 'dep-11',
    pack: 'deep',
    en: 'Who is most likely to Google their own name just to see what pops up?',
    fr: 'Qui est le plus susceptible de taper son propre nom sur Google juste pour voir ?',
  },
  {
    id: 'dep-12',
    pack: 'deep',
    en: 'Who is most likely to have the most unhinged screen time report?',
    fr: 'Qui est le plus susceptible d’avoir le temps d’écran le plus indécent ?',
  },
  {
    id: 'dep-13',
    pack: 'deep',
    en: 'Who is most likely to say "I don’t care where we eat" and then reject every suggestion?',
    fr: 'Qui est le plus susceptible de dire « peu importe où on mange » puis de refuser toutes les idées ?',
  },
  {
    id: 'dep-14',
    pack: 'deep',
    en: 'Who is most likely to have a secret finsta or burner account?',
    fr: 'Qui est le plus susceptible d’avoir un compte secondaire secret ?',
  },
  {
    id: 'dep-15',
    pack: 'deep',
    en: 'Who is most likely to double-text, triple-text, and then send a meme?',
    fr: 'Qui est le plus susceptible d’envoyer 3 messages d’affilée puis un mème ?',
  },
  {
    id: 'dep-16',
    pack: 'deep',
    en: 'Who is most likely to silently judge everyone’s music taste?',
    fr: 'Qui est le plus susceptible de juger secrètement les goûts musicaux de tout le monde ?',
  },
  {
    id: 'dep-17',
    pack: 'deep',
    en: 'Who is most likely to be the group therapist at 1 AM?',
    fr: 'Qui est le plus susceptible de jouer le psy du groupe à 1h du matin ?',
  },
  {
    id: 'dep-18',
    pack: 'deep',
    en: 'Who is most likely to embellish a story by 300% for dramatic effect?',
    fr: 'Qui est le plus susceptible d’exagérer une histoire de 300 % pour le spectacle ?',
  },
  {
    id: 'dep-19',
    pack: 'deep',
    en: 'Who is most likely to secretly think they are the funniest person in this room?',
    fr: 'Qui est le plus susceptible de penser secrètement qu’il/elle est la personne la plus drôle ici ?',
  },
  {
    id: 'dep-20',
    pack: 'deep',
    en: 'Who is most likely to get caught lying because they immediately start smiling?',
    fr: 'Qui est le plus susceptible de se faire griller en train de mentir parce qu’il/elle sourit tout de suite ?',
  },
  {
    id: 'dep-21',
    pack: 'deep',
    en: 'Who is most likely to ghost a group chat for two weeks and reappear like nothing happened?',
    fr: 'Qui est le plus susceptible de disparaître d’un groupe WhatsApp pendant 2 semaines et revenir comme si de rien n’était ?',
  },
  {
    id: 'dep-22',
    pack: 'deep',
    en: 'Who is most likely to overthink a one-word text message for 3 hours?',
    fr: 'Qui est le plus susceptible d’analyser un message d’un seul mot pendant 3 heures ?',
  },
  {
    id: 'dep-23',
    pack: 'deep',
    en: 'Who is most likely to say "I’m fine" when they are definitely not fine?',
    fr: 'Qui est le plus susceptible de dire « ça va » quand ça ne va clairement pas ?',
  },
  {
    id: 'dep-24',
    pack: 'deep',
    en: 'Who is most likely to drop everything at midnight to help a friend?',
    fr: 'Qui est le plus susceptible de tout lâcher à minuit pour aider un ami ?',
  },
  {
    id: 'dep-25',
    pack: 'deep',
    en: 'Who is most likely to check their reflection in every single window they walk past?',
    fr: 'Qui est le plus susceptible de vérifier son reflet dans chaque vitrine qu’il/elle croise ?',
  },
  {
    id: 'dep-26',
    pack: 'deep',
    en: 'Who is most likely to spend way too much money on food delivery every week?',
    fr: 'Qui est le plus susceptible de dépenser beaucoup trop en livraison de repas chaque semaine ?',
  },
  {
    id: 'dep-27',
    pack: 'deep',
    en: 'Who is most likely to win an argument even when they know they’re wrong?',
    fr: 'Qui est le plus susceptible de gagner un débat même en sachant qu’il/elle a tort ?',
  },
  {
    id: 'dep-28',
    pack: 'deep',
    en: 'Who is most likely to have the messiest camera roll?',
    fr: 'Qui est le plus susceptible d’avoir la galerie photo la plus chaotique ?',
  },
  {
    id: 'dep-29',
    pack: 'deep',
    en: 'Who is most likely to pretend to know a song everyone else is singing?',
    fr: 'Qui est le plus susceptible de faire semblant de connaître une chanson que tout le monde chante ?',
  },
  {
    id: 'dep-30',
    pack: 'deep',
    en: 'Who is most likely to secretly love gossip while claiming they "hate drama"?',
    fr: 'Qui est le plus susceptible d’adorer les potins tout en jurant « détester le drama » ?',
  },
  {
    id: 'dep-31',
    pack: 'deep',
    en: 'Who is most likely to turn any casual debate into a full courtroom trial?',
    fr: 'Qui est le plus susceptible de transformer une discussion banale en procès au tribunal ?',
  },
  {
    id: 'dep-32',
    pack: 'deep',
    en: 'Who is most likely to still have a crush on a fictional character?',
    fr: 'Qui est le plus susceptible d’avoir encore un crush sur un personnage fictif ?',
  },
  {
    id: 'dep-33',
    pack: 'deep',
    en: 'Who is most likely to lie about having read a famous book?',
    fr: 'Qui est le plus susceptible de mentir en disant avoir lu un livre célèbre ?',
  },
  {
    id: 'dep-34',
    pack: 'deep',
    en: 'Who is most likely to get offended by a horoscope?',
    fr: 'Qui est le plus susceptible de se vexer à cause d’un horoscope ?',
  },
  {
    id: 'dep-35',
    pack: 'deep',
    en: 'Who is most likely to take 40 selfies to post just one?',
    fr: 'Qui est le plus susceptible de prendre 40 selfies pour n’en poster qu’un seul ?',
  },
  {
    id: 'dep-36',
    pack: 'deep',
    en: 'Who is most likely to be brutally honest without realizing it?',
    fr: 'Qui est le plus susceptible d’être brutalement honnête sans même s’en rendre compte ?',
  },
  {
    id: 'dep-37',
    pack: 'deep',
    en: 'Who is most likely to secretly keep score of who paid last time?',
    fr: 'Qui est le plus susceptible de tenir secrètement les comptes de qui a payé la dernière fois ?',
  },
  {
    id: 'dep-38',
    pack: 'deep',
    en: 'Who is most likely to have a completely different personality at work vs. with friends?',
    fr: 'Qui est le plus susceptible d’avoir une personnalité totalement différente au travail et entre amis ?',
  },
  {
    id: 'dep-39',
    pack: 'deep',
    en: 'Who is most likely to still be awake scrolling at 4 AM?',
    fr: 'Qui est le plus susceptible de scroller encore sur son téléphone à 4h du matin ?',
  },
  {
    id: 'dep-40',
    pack: 'deep',
    en: 'Who is most likely to give someone the silent treatment instead of saying what’s wrong?',
    fr: 'Qui est le plus susceptible de faire la tête en silence au lieu de dire ce qui ne va pas ?',
  },
  {
    id: 'dep-41',
    pack: 'deep',
    en: 'Who is most likely to be the first one to move abroad for love?',
    fr: 'Qui est le plus susceptible de tout quitter pour partir vivre à l’étranger par amour ?',
  },
  {
    id: 'dep-42',
    pack: 'deep',
    en: 'Who is most likely to secretly think they could beat everyone here in a fight?',
    fr: 'Qui est le plus susceptible de penser secrètement qu’il/elle pourrait battre tout le monde ici ?',
  },
];

function loadRecentIds() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecentIds(ids) {
  try {
    // Keep at most 100 recent IDs so the pool always refreshes cleanly
    localStorage.setItem(RECENT_KEY, JSON.stringify(ids.slice(-100)));
  } catch {
    // Ignore storage errors
  }
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function drawPrompts(pack = 'all', count = 10) {
  const pool = pack === 'all' ? PROMPTS : PROMPTS.filter((p) => p.pack === pack);
  const recentSet = new Set(loadRecentIds());

  const fresh = shuffle(pool.filter((p) => !recentSet.has(p.id)));
  const stale = shuffle(pool.filter((p) => recentSet.has(p.id)));

  const selected = [...fresh, ...stale].slice(0, Math.min(count, pool.length));

  // Persist newly drawn IDs so subsequent games avoid repeating them
  const nextRecent = [...loadRecentIds().filter((id) => !selected.some((s) => s.id === id)), ...selected.map((s) => s.id)];
  saveRecentIds(nextRecent);

  return selected;
}
