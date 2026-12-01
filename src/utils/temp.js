const tagList = [
    {name: '4-koma', desc: "A manga in the 'yonkoma' format, which consists of… equal-sized panels arranged in a vertical strip."},,
{name: 'Achromatic', desc: 'Contains animation that is primarily done in black and white.'},,
{name: 'Achronological Order', desc: 'Chapters or episodes do not occur in chronological order.'},,
{name: 'Acrobatics', desc: 'The art of jumping, tumbling, and balancing. Often… trampolining, tightropes, or general gymnastics.'},,
{name: 'Acting', desc: 'Centers around actors or the acting industry.'},,
{name: 'Adoption', desc: 'Features a character who has been adopted by someone who is neither of their biological parents.'},, 
{name: 'Advertisement', desc: 'Produced in order to promote the products of a certain company.'},,
{name: 'Afterlife', desc: 'Partly or completely set in the afterlife.'},,
{name: 'Age Gap', desc: 'Prominently features romantic relations between people with a significant age difference.'},,
{name: 'Age Regression', desc: 'Prominently features a character who was returned to a younger state.'},,
{name: 'Agender', desc: 'Prominently features agender characters.'},,
{name: 'Agriculture', desc: 'Prominently features agriculture practices.'},,
{name: 'Airsoft', desc: 'Centers around the sport of airsoft.'},,
{name: 'Alchemy', desc: 'Features character(s) who practice alchemy.'},,
{name: 'Aliens', desc: 'Prominently features extraterrestrial lifeforms.'},,

{name: 'Alternate Universe', desc: 'Features multiple alternate universes in the same series.'},,

{name: 'American Football', desc: 'Centers around the sport of American football.'},,

{name: 'Amnesia', desc: 'Prominently features a character(s) with memory loss.'},,

{name: 'Anachronism', desc: 'Prominently features elements that are out of plac…icularly modern elements in a historical setting.'},,

{name: 'Ancient China', desc: 'Setting in ancient china, does not apply to fantasy settings.'},,

{name: 'Angels', desc: 'Prominently features spiritual beings usually repr…s and halos and believed to be attendants of God.'},,

{name: 'Animals', desc: 'Prominently features animal characters in a leading role.'},,

{name: 'Anthology', desc: 'A collection of separate works collated into a single release.'},,

{name: 'Anthropomorphism', desc: 'Contains non-human character(s) that have attributes or characteristics of a human being.'},,

{name: 'Anti-Hero', desc: 'Features a protagonist who lacks conventional hero…butes and may be considered a borderline villain.'},,

{name: 'Archery', desc: 'Centers around the sport of archery, or prominently features the use of archery in combat.'},,

{name: 'Aromantic', desc: 'Features a character who experiences little to no romantic attraction.'},,

{name: 'Arranged Marriage', desc: 'Features two characters made to marry each other, usually by their family.'},,

{name: 'Artificial Intelligence', desc: 'Intelligent non-organic machines that work and react similarly to humans.'},,

{name: 'Asexual', desc: "Features a character who isn't sexually attracted to people of any sex or gender."},,

{name: 'Assassins', desc: 'Centers around characters who murder people as a profession.'},,

{name: 'Astronomy', desc: 'Relating or centered around the study of celestial objects and phenomena, space, or the universe.'},,

{name: 'Athletics', desc: 'Centers around sporting events that involve competitive running, jumping, throwing, or walking.'},,

{name: 'Augmented Reality', desc: 'Prominently features events with augmented reality as the main setting.'},,

{name: 'Autobiographical', desc: 'Real stories and anecdotes written by the author about their own life.'},,

{name: 'Aviation', desc: 'Regarding the flying or operation of aircraft.'},,

{name: 'Badminton', desc: 'Centers around the sport of badminton.'},,

{name: 'Ballet', desc: 'Prominently features the dance art of ballet. Both traditional and contemporary styles.'},,

{name: 'Band', desc: 'Main cast is a group of musicians.'},,

{name: 'Bar', desc: 'Partly or completely set in a bar.'},,

{name: 'Baseball', desc: 'Centers around the sport of baseball.'},,

{name: 'Basketball', desc: 'Centers around the sport of basketball.'},,

{name: 'Battle Royale', desc: 'Centers around a fierce group competition, often violent and with only one winner.'},,

{name: 'Biographical', desc: 'Based on true stories of real persons living or dead, written by another.'},,

{name: 'Bisexual', desc: 'Features a character who is romantically or sexual…tracted to people of more than one sex or gender.'},,

{name: 'Blackmail', desc: 'Features a character blackmailing another.'},,

{name: 'Board Game', desc: 'Centers around characters playing board games.'},,

{name: 'Boarding School', desc: 'Features characters attending a boarding school.'},,

{name: 'Body Horror', desc: 'Features characters who undergo horrific transform…s or disfigurement, often to their own detriment.'},,

{name: 'Body Image', desc: 'Features themes of self-esteem concerning perceive…eating disorders, fatphobia, and body dysmorphia.'},,

{name: 'Body Swapping', desc: 'Centers around individuals swapping bodies with one another.'},,

{name: 'Bowling', desc: 'Centers around the sport of Bowling.'},,

{name: 'Boxing', desc: 'Centers around the sport of boxing.'},,

{name: "Boys' Love", desc: 'Prominently features romance between two males, not inherently sexual.'},,

{name: 'Brainwashing', desc: 'Centers on one or more characters who are mentally… behave abnormally or act against their own will.'},,

{name: 'Bullying', desc: 'Prominently features the use of force for intimidation, often in a school setting.'},,

{name: 'Butler', desc: 'Prominently features a character who is a butler.'},,

{name: 'Calligraphy', desc: 'Centers around the art of calligraphy.'},,

{name: 'Camping', desc: 'Features the recreational activity of camping, eit… in a tent, vehicle, or simply sleeping outdoors.'},,

{name: 'Cannibalism', desc: 'Prominently features the act of consuming another member of the same species as food.'},,

{name: 'Card Battle', desc: 'Centers around individuals competing in card games.'},,

{name: 'Cars', desc: 'Centers around the use of automotive vehicles.'},,

{name: 'Centaur', desc: 'Prominently features a character with a human upper body and the lower body of a horse.'},,

{name: 'CGI', desc: 'Prominently features scenes created with computer-generated imagery.'},,

{name: 'Cheating', desc: 'Features a character with a partner shown being intimate with someone else consensually.'},,

{name: 'Cheerleading', desc: 'Centers around the activity of cheerleading.'},,

{name: 'Chibi', desc: 'Features "super deformed" character designs with smaller, rounder proportions and a cute look.'},,

{name: 'Chimera', desc: 'Features a beast made by combining animals, usually with humans.'},,

{name: 'Chuunibyou', desc: 'Prominently features a character with "Middle Scho…ult or falsely believes they have special powers.'},,

{name: 'Circus', desc: 'Prominently features a circus.'},,

{name: 'Class Struggle', desc: 'Contains conflict born between the different socia…n dominant elite and a suffering oppressed group.'},,

{name: 'Classic Literature', desc: 'Discusses or adapts a work of classic world literature.'},,

{name: 'Classical Music', desc: 'Centers on the musical style of classical, not to …ed to anime that use classical in its soundtrack.'},,
 
{name: 'Clone', desc: 'Prominently features a character who is an artificial exact copy of another organism.'},,

{name: 'Coastal', desc: 'Story prominently takes place near the beach or ar…d a coastal area/town. Setting is near the ocean.'},,
 
{name: 'Cohabitation', desc: 'Features two or more people who live in the same h…ld and develop a romantic or sexual relationship.'},,

{name: 'College', desc: 'Partly or completely set in a college or university.'},,

{name: 'Coming of Age', desc: "Centers around a character's transition from childhood to adulthood."},,

{name: 'Conspiracy', desc: 'Contains one or more factions controlling or attempting to control the world from the shadows.'},,

{name: 'Cosmic Horror', desc: 'A type of horror that emphasizes human insignifica…ring the unknown and being powerless to fight it.'},,
 
{name: 'Cosplay', desc: 'Features dressing up as a different character or profession.'},,
 
{name: 'Cowboys', desc: 'Features Western or Western-inspired cowboys.'},,

{name: 'Crafts', desc: 'Features themes or activities with crafts and hand…es. Includes ceramics, pottery, woodworking, etc.'},,

{name: 'Creature Taming', desc: 'Features the taming of animals, monsters, or other creatures.'},,
 
{name: 'Crime', desc: 'Centers around unlawful activities punishable by the state or other authority.'},,

{name: 'Criminal Organization', desc: 'Prominently features a group of people who commit crimes for illicit or violent purposes.'},,

{name: 'Crossdressing', desc: 'Prominently features a character dressing up as the opposite sex.'},,

{name: 'Crossover', desc: 'Centers around the placement of two or more otherw… or universes into the context of a single story.'},,
 
{name: 'Cult', desc: 'Features a social group with unorthodox religious,…piritual, or philosophical beliefs and practices.'},,

{name: 'Cultivation', desc: 'Features characters using training, often martial …s "life force") and gain strength or immortality.'},,
 
{name: 'Curses', desc: 'Features a character, object or area that has been…rsed, usually by a malevolent supernatural force.'},,

{name: 'Cute Boys Doing Cute Things', desc: 'Centers around male characters doing cute activiti…with little to no emphasis on drama and conflict.'},,
 
{name: 'Cute Girls Doing Cute Things', desc: 'Centers around female characters doing cute activi…ith little to no emphasis on drama and conflict.\n'},,

{name: 'Cyberpunk', desc: 'Set in a future of advanced technological and scie…hievements that have resulted in social disorder.'},,

{name: 'Cyborg', desc: 'Prominently features a human character whose physi…ctions are aided or enhanced by artificial means.'},,
 
{name: 'Cycling', desc: 'Centers around the sport of cycling.'},,

{name: 'Dancing', desc: 'Centers around the art of dance.'},,
 
{name: 'Death Game', desc: 'Features characters participating in a game, where failure results in death.'},,

{name: 'Delinquents', desc: 'Features characters with a notorious image and attitude, sometimes referred to as "yankees".'},,
 
{name: 'Demons', desc: 'Prominently features malevolent otherworldly creatures.'},,


{name: 'Denpa', desc: 'Works that feature themes of social dissociation, …onography: telephone poles, rooftops, and trains.'},
 
{name: 'Desert', desc: 'Prominently features a desert environment.'},
 
{name: 'Detective', desc: 'Features a character who investigates and solves crimes.'},
 
{name: 'Dinosaurs', desc: 'Prominently features Dinosaurs, prehistoric reptiles that went extinct millions of years ago.'},
 
{name: 'Disability', desc: "A work that features one or more characters with a…'s ability to engage in certain tasks or actions."},
 
{name: 'Dissociative Identities', desc: 'A case where one or more people share the same body.'},
 
{name: 'Dragons', desc: 'Prominently features mythical reptiles which generally have wings and can breathe fire.'},
 
{name: 'Drawing', desc: 'Centers around the art of drawing, including manga and doujinshi.'},
 
{name: 'Drugs', desc: 'Prominently features the usage of drugs such as opioids, stimulants, hallucinogens etc.'},
 
{name: 'Dullahan', desc: 'Prominently features a character who is a Dullahan…h a head that can be detached from its main body.'},
 
{name: 'Dungeon', desc: 'Prominently features a dungeon environment.'},
 
{name: 'Dystopian', desc: 'Partly or completely set in a society characterized by poverty, squalor or oppression.'},
 
{name: 'E-Sports', desc: 'Prominently features professional video game competitions, tournaments, players, etc.'},
 
{name: 'Eco-Horror', desc: 'Utilizes a horrifying depiction of ecology to explore man and its relationship with nature.'},
 
{name: 'Economics', desc: 'Centers around the field of economics.'},
 
{name: 'Educational', desc: 'Primary aim is to educate the audience.'},
 
{name: 'Elderly Protagonist', desc: 'The protagonist is either over 60 years of age, ha…-humans, is considered elderly for their species.'},
 
{name: 'Elf', desc: 'Prominently features a character who is an elf.'},
 
{name: 'Ensemble Cast', desc: 'Features a large cast of characters with (almost) equal screen time and importance to the plot.'},
 
{name: 'Environmental', desc: 'Concern with the state of the natural world and how humans interact with it.'},
 
{name: 'Episodic', desc: 'Features story arcs that are loosely tied or lack an overarching plot.'},
 
{name: 'Ero Guro', desc: 'Japanese literary and artistic movement originatin…sque eroticism, sexual corruption, and decadence.'},
 
{name: 'Espionage', desc: 'Prominently features characters infiltrating an or…nization in order to steal sensitive information.'},
 
{name: 'Estranged Family', desc: 'At least one family member of the MC intentionally…ances themselves from a person related to the MC.'},
 
{name: 'Exiled', desc: 'Features a character or characters that get banish…stracized from a place or group they belonged to.'},
 
{name: 'Exorcism', desc: 'Involving religious methods of vanquishing youkai, demons, or other supernatural entities.'},
 
{name: 'Fairy', desc: 'Prominently features a character who is a fairy.'},
 
{name: 'Fairy Tale', desc: 'This work tells a fairy tale, centers around fairy tales, or is based on a classic fairy tale.'},
 
{name: 'Fake Relationship', desc: 'When two characters enter a fake relationship that mutually benefits one or both involved.'},
 
{name: 'Family Life', desc: 'Centers around the activities of a family unit.'},
 
{name: 'Fashion', desc: 'Centers around the fashion industry.'},
 
{name: 'Female Harem', desc: 'Main cast features the protagonist plus several fe…aracters who are romantically interested in them.'},
 
{name: 'Female Protagonist', desc: 'Main character is female.'},
 
{name: 'Femboy', desc: 'Features a boy who exhibits characteristics or beh…nsidered in many cultures to be typical of girls.'},
 
{name: 'Fencing', desc: 'Centers around the sport of fencing.'},
 
{name: 'Filmmaking', desc: 'Centers around the art of filmmaking.'},
 
{name: 'Firefighters', desc: 'Centered around the life and activities of rescuers specialised in firefighting.'},
 
{name: 'Fishing', desc: 'Centers around the sport of fishing.'},
 
{name: 'Fitness', desc: 'Centers around exercise with the aim of improving physical health.'},
 
{name: 'Flash', desc: 'Created using Flash animation techniques.'},
 
{name: 'Food', desc: 'Centers around cooking or food appraisal.'},
 
{name: 'Football', desc: 'Centers around the sport of football (known in the USA as "soccer").'},
 
{name: 'Foreign', desc: 'Partly or completely set in a country outside the country of origin.'},
 
{name: 'Found Family', desc: 'Features a group of characters with no biological …t are united in a group providing social support.'},
 
{name: 'Fugitive', desc: 'Prominently features a character evading capture by an individual or organization.'},
 
{name: 'Full CGI', desc: 'Almost entirely created with computer-generated imagery.'},
 
{name: 'Full Color', desc: 'Manga that were initially published in full color.'},
 
{name: 'Gambling', desc: 'Centers around the act of gambling.'},
 
{name: 'Gangs', desc: 'Centers around gang organizations.'},
 
{name: 'Gekiga', desc: 'An alternative comics movement of mature manga wit… predominantly from the late 1950s through 1970s.'},
 
{name: 'Gender Bending', desc: 'Prominently features a character who dresses and b…been transformed into a person of another gender.'},
 
{name: 'Ghost', desc: 'Prominently features a character who is a ghost.'},
 
{name: 'Go', desc: 'Centered around the game of Go.'},
 
{name: 'Goblin', desc: 'A goblin is a monstrous creature from European fol…us, and greedy. Sometimes with magical abilities.'},
 
{name: 'Gods', desc: 'Prominently features a character of divine or religious nature.'},
 
{name: 'Golf', desc: 'Centers around the sport of golf.'},
 
{name: 'Gore', desc: 'Prominently features graphic bloodshed and violence.'},
 
{name: 'Graduation Project', desc: 'A work made by students in place of an exam, typic…rse or as a work for a specific year of a course.'},
 
{name: 'Guns', desc: 'Prominently features the use of guns in combat.'},
 
{name: 'Gyaru', desc: 'Prominently features a female character who has a …ed hair, and excessive makeup. Also known as gal.'},
 
{name: 'Handball', desc: 'Centers around the sport of handball.'},
 
{name: 'Henshin', desc: 'Prominently features character or costume transformations which often grant special abilities.'},
 
{name: 'Heterosexual', desc: 'Prominently features a romance between a man and a woman, not inherently sexual.'},
 
{name: 'Hikikomori', desc: 'Prominently features a character who withdraws from social life, often seeking extreme isolation.'},
 
{name: 'Hip-hop Music', desc: 'Centers on the musical style of hip-hop, not to be…lied to anime that use hip-hop in its soundtrack.'},
 
{name: 'Historical', desc: 'Partly or completely set during a real period of world history.'},
 
{name: 'Homeless', desc: 'Prominently features a character that is homeless.'},
 
{name: 'Horticulture', desc: 'The story prominently features plant care and gardening.'},
 
{name: 'Human Experimentation', desc: 'Features experiments that use human and humanoid beings as test subjects.'},
 
{name: 'Ice Sports', desc: 'Centers around Ice Sports.'},
 
{name: 'Idol', desc: 'Centers around the life and activities of an idol.'},
 
{name: 'Incest', desc: 'Features sexual or romantic relations between characters who are related by blood.'},
 
{name: 'Indigenous Cultures', desc: 'Prominently features real-life indigenous cultures.'},
 
{name: 'Inn', desc: 'Partially or completely set in an Inn or Hotel.'},
 
{name: 'Inseki', desc: 'Features sexual or romantic relations among step, …pted, and other non-blood related family members.'},
 
{name: 'Interspecies', desc: 'Romance between characters of different species.'},
 
{name: 'Isekai', desc: 'Features a character from a modern-day setting bei…world and has to adapt to their new surroundings.'},
 
{name: 'Iyashikei', desc: "Primary aim is to heal the audience through serene depictions of characters' daily lives."},
 
{name: 'Jazz Music', desc: 'Centers on the musical style of jazz, not to be applied to anime that use jazz in its soundtrack.'},
 
{name: 'Josei', desc: 'Target demographic is adult females.'},
 
{name: 'Judo', desc: 'Centers around the sport of judo.'},
 
{name: 'Kabuki', desc: 'Prominently features the traditional Japanese theater art of kabuki.'},
 
{name: 'Kaiju', desc: 'Prominently features giant monsters.'},
 
{name: 'Karuta', desc: 'Centers around the game of karuta.'},
 
{name: 'Kemonomimi', desc: 'Prominently features humanoid characters with animal ears.'},
 
{name: 'Kids', desc: 'Target demographic is young children.'},
 
{name: 'Kingdom Management', desc: 'Characters in these series take on the responsibil…sting one, or build their own from the ground up.'},
 
{name: 'Konbini', desc: 'Predominantly features a convenience store.'},
 
{name: 'Kuudere', desc: 'Prominently features a character who generally ret… them, they have a very warm and loving interior.'},
 
{name: 'Lacrosse', desc: 'A team game played with a ball and lacrosse sticks.'},
 
{name: 'Language Barrier', desc: 'A barrier to communication between people who are unable to speak a common language.'},
 
{name: 'LGBTQ+ Themes', desc: 'Prominently features characters or themes associat… community, such as sexuality or gender identity.'},
 
{name: 'Long Strip', desc: 'Manga originally published in a vertical, long-str…r viewing on smartphones. Also known as webtoons.'},
 
{name: 'Lost Civilization', desc: 'Featuring a civilization with few ruins or records that exist in present day knowledge.'},
 
{name: 'Love Triangle', desc: 'Centered around romantic feelings between more than two people. Includes all love polygons.'},
 
{name: 'Mafia', desc: 'Centered around Italian organised crime syndicates.'},
 
{name: 'Magic', desc: 'Prominently features magical elements or the use of magic.'},
 
{name: 'Mahjong', desc: 'Centered around the game of mahjong.'},
 
{name: 'Maids', desc: 'Prominently features a character who is a maid.'},
 
{name: 'Makeup', desc: 'Centers around the makeup industry.'},
{name: 'Male Harem', desc: 'Main cast features the protagonist plus several ma…aracters who are romantically interested in them.'},
 
{name: 'Male Protagonist', desc: 'Main character is male.'},
 
{name: 'Manzai', desc: 'Prominently features an act of traditional Japanese comedy that involves two performers.'},
 
{name: 'Marriage', desc: 'Centers around marriage between two or more characters.'},
 
{name: 'Martial Arts', desc: 'Centers around the use of traditional hand-to-hand combat.'},
 
{name: 'Matchmaking', desc: 'Prominently features either a matchmaker or events…t of matchmaking with eventual marriage in sight.'},
 
{name: 'Matriarchy', desc: 'Prominently features a country that is ruled by a … society that is dominated by female inheritance.'},
 
{name: 'Medicine', desc: 'Centered around the activities of people working in the field of medicine.'},
 
{name: 'Medieval', desc: 'Partially or completely set in the Middle Ages or …es elements such as European castles and knights.'},
 
{name: 'Memory Manipulation', desc: 'Prominently features a character(s) who has had their memories altered.'},
 
{name: 'Mermaid', desc: 'A mythological creature with the body of a human and the tail of a fish.'},
 
{name: 'Meta', desc: 'Features fourth wall-breaking references to itself or genre tropes.'},
 
{name: 'Metal Music', desc: 'Centers on the musical style of metal, not to be applied to anime that use metal in its soundtrack.'},
 
{name: 'Middle East', desc: 'Partially or completely set in the Middle East, does not apply to fantasy settings.'},
 
{name: 'Military', desc: 'Centered around the life and activities of military personnel.'},
 
{name: 'Mixed Gender Harem', desc: 'Main cast features the protagonist plus several pe… gender, who are romantically interested in them.'},
 
{name: 'Mixed Media', desc: 'Features a combination of different media and anim…rks with normal usage of CGI in their production.'},
 
{name: 'Modeling', desc: 'Features a line of work with the purpose of displa…re drawing, painting, sculpting, and photography.'},
 
{name: 'Monster Boy', desc: 'Prominently features a male character who is a part-monster.'},
 
{name: 'Monster Girl', desc: 'Prominently features a female character who is part-monster.'},
 
{name: 'Mopeds', desc: 'Prominently features mopeds.'},
 
{name: 'Motorcycles', desc: 'Prominently features the use of motorcycles.'},
 
{name: 'Mountaineering', desc: 'Prominently features characters discussing or hiking mountains.'},
 
{name: 'Musical Theater', desc: 'Features a performance that combines songs, spoken dialogue, acting, and dance.'},
 
{name: 'Mythology', desc: 'Prominently features mythological elements, especially those from religious or cultural tradition.'},
 
{name: 'Natural Disaster', desc: 'It focuses on catastrophic events of natural origi…s struggle to survive and overcome the adversity.'},
 
{name: 'Necromancy', desc: 'When the dead are summoned as spirits, skeletons, …of gaining information or to be used as a weapon.'},
 
{name: 'Nekomimi', desc: 'Humanoid characters with cat-like features such as cat ears and a tail.'},
 
{name: 'Ninja', desc: 'Prominently features Japanese warriors traditional… trained in espionage, sabotage and assasination.'},
 
{name: 'No Dialogue', desc: 'This work contains no dialogue.'},
 
{name: 'Noir', desc: 'Stylized as a cynical crime drama with low-key visuals.'},
 
{name: 'Non-fiction', desc: 'A work that provides information regarding a real …pic and does not focus on an imaginary narrative.'},
 
{name: 'Nudity', desc: 'Features a character wearing no clothing or exposing intimate body parts.'},
 
{name: 'Nun', desc: 'Prominently features a character who is a nun.'},
 
{name: 'Office', desc: 'Features people who work in a business office.'},
 
{name: 'Office Lady', desc: 'Prominently features a female office worker or OL.'},
 
{name: 'Oiran', desc: 'Prominently features a courtesan character of the Japanese Edo Period.'},
 
{name: 'Ojou-sama', desc: 'Features a wealthy, high-class, oftentimes stuck up and demanding female character.'},
 
{name: 'Orphan', desc: 'Prominently features a character that is an orphan.'},
 
{name: 'Otaku Culture', desc: 'Centers around the culture of a fanatical fan-base.'},
 
{name: 'Outdoor Activities', desc: 'Centers around hiking, camping or other outdoor activities.'},
 
{name: 'Pandemic', desc: 'Prominently features a disease prevalent over a whole country or the world.'},
 
{name: 'Parenthood', desc: 'Centers around the experience of raising a child.'},
 
{name: 'Parkour', desc: 'Centers around the sport of parkour.'},
 
{name: 'Parody', desc: 'Features deliberate exaggeration of popular tropes or a particular genre to comedic effect.'},
 
{name: 'Philosophy', desc: 'Relating or devoted to the study of the fundamental nature of knowledge, reality, and existence.'},
 
{name: 'Photography', desc: 'Centers around the use of cameras to capture photos.'},
 
{name: 'Pirates', desc: 'Prominently features sea-faring adventurers branded as criminals by the law.'},
 
{name: 'Poker', desc: 'Centers around the game of poker or its variations.'},
 
{name: 'Police', desc: 'Centers around the life and activities of law enforcement officers.'},
 
{name: 'Politics', desc: 'Centers around politics, politicians, or government activities.'},
 
{name: 'Polyamorous', desc: 'Features a character who is in a consenting relationship with multiple people at one time.'},
 
{name: 'Post-Apocalyptic', desc: 'Partly or completely set in a world or civilization after a global disaster.'},
 
{name: 'POV', desc: 'Point of View; features scenes shown from the perspective of the series protagonist.'},
 
{name: 'Poverty', desc: 'Centers around the theme of people experiencing or observing poverty.'},
 
{name: 'Pregnancy', desc: 'Features pregnant female characters or discusses the topic of pregnancy.'},
 
{name: 'Primarily Adult Cast', desc: 'Main cast is mostly composed of characters above a high school age.'},
 
{name: 'Primarily Animal Cast', desc: 'Main cast is mostly composed animal or animal-like characters.'},
 
{name: 'Primarily Child Cast', desc: 'Main cast is mostly composed of characters below a high school age.'},
 
{name: 'Primarily Female Cast', desc: 'Main cast is mostly composed of female characters.'},
 
{name: 'Primarily Male Cast', desc: 'Main cast is mostly composed of male characters.'},
 
{name: 'Primarily Teen Cast', desc: 'Main cast is mostly composed of teen characters.'},
 
{name: 'Prison', desc: 'Partly or completely set in a prison.'},
 
{name: 'Prophecy', desc: 'Features characters or plot elements that revolve around predicting the future.'},
 
{name: 'Proxy Battle', desc: 'A proxy battle is a battle where humans use creatu…ply evolving them/changing them into battle mode.'},
 
{name: 'Psychosexual', desc: 'Work that involves the psychological aspects of sexual impulses.'},
 
{name: 'Puppetry', desc: 'Animation style involving the manipulation of puppets to act out scenes.'},
 
{name: 'Rakugo', desc: 'Rakugo is the traditional Japanese performance art of comic storytelling.'},
 
{name: 'Real Robot', desc: 'Prominently features mechanical designs loosely influenced by real-world robotics.'},
 
{name: 'Rehabilitation', desc: 'Prominently features the recovery of a character who became incapable of social life or work.'},
 
{name: 'Reincarnation', desc: 'Features a character being born again after death, typically as another person or in another world.'},
 
{name: 'Religion', desc: 'Centers on the belief that humanity is related to …rnatural, transcendental, and spiritual elements.'},
 
{name: 'Rescue', desc: 'Centers around operations that carry out urgent tr…e teams, trauma surgeons, firefighters, and more.'},
 
{name: 'Restaurant', desc: 'Features a business that prepares and serves food …to customers. Also encompasses cafes and bistros.'},
 
{name: 'Revenge', desc: 'Prominently features a character who aims to exact punishment in a resentful or vindictive manner.'},
 
{name: 'Reverse Isekai', desc: 'Features a character from a fantasy world who is transported into a modern-day setting.'},
 
{name: 'Robots', desc: 'Prominently features humanoid machines.'},
 
{name: 'Rock Music', desc: 'Centers on the musical style of rock, not to be applied to anime that use rock in its soundtrack.'},
 
{name: 'Rotoscoping', desc: 'Animation technique that animators use to trace ov…age, frame by frame, to produce realistic action.'},
 
{name: 'Royal Affairs', desc: 'Features nobility, alliances, arranged marriage, s…ious orders and other elements of royal politics.'},
 
{name: 'Rugby', desc: 'Centers around the sport of rugby.'},
 
{name: 'Rural', desc: 'Partly or completely set in the countryside.'},
 
{name: 'Samurai', desc: 'Prominently features warriors of medieval Japanese nobility bound by a code of honor.'},
 
{name: 'Satire', desc: 'Prominently features the use of comedy or ridicule to expose and criticise social phenomena.'},
 
{name: 'School', desc: 'Partly or completely set in a primary or secondary educational institution.'},
 
{name: 'School Club', desc: 'Partly or completely set in a school club scene.'},
 
{name: 'Scuba Diving', desc: 'Prominently features characters diving with the aid of special breathing equipment.'},
 
{name: 'Seinen', desc: 'Target demographic is adult males.'},
 
{name: 'Shapeshifting', desc: "Features character(s) who changes one's appearance or form."},
 
{name: 'Ships', desc: 'Prominently features the use of sea-based transportation vessels.'},
 
{name: 'Shogi', desc: 'Centers around the game of shogi.'},
 
{name: 'Short-Form Chapter', desc: 'Manga which consists of the chapters being up to two pages long.'},
 
{name: 'Shoujo', desc: 'Target demographic is teenage and young adult females.'},
 
{name: 'Shounen', desc: 'Target demographic is teenage and young adult males.'},
 
{name: 'Shrine Maiden', desc: 'Prominently features a character who is a shrine maiden.'},
 
{name: 'Skateboarding', desc: 'Centers around or prominently features skateboarding as a sport.'},
 
{name: 'Skeleton', desc: 'Prominently features skeleton(s) as a character.'},
 
{name: 'Slapstick', desc: 'Prominently features comedy based on deliberately clumsy actions or embarrassing events.'},
 
{name: 'Slavery', desc: 'Prominently features slaves, slavery, or slave trade.'},
 
{name: 'Snowscape', desc: 'Prominently or partially set in a snowy environment.'},

{name: 'Software Development', desc: 'Centers around characters developing or programming a piece of technology, software, gaming, etc.'},
 
{name: 'Space', desc: 'Partly or completely set in outer space.'},
 
{name: 'Space Opera', desc: 'Centers around space warfare, advanced technology, chivalric romance and adventure.'},
 
{name: 'Spearplay', desc: 'Prominently features the use of spears in combat.'},
 
{name: 'Steampunk', desc: 'Prominently features technology and designs inspir… 19th-century industrial steam-powered machinery.'},
 
{name: 'Stop Motion', desc: 'Animation style characterized by physical objects …etween frames to create the illusion of movement.'},
 
{name: 'Succubus', desc: 'Prominently features a character who is a succubus…owess to trap and seduce people to feed off them.'},
 
{name: 'Suicide', desc: "The act or an instance of taking or attempting to take one's own life voluntarily and intentionally."},
 
{name: 'Sumo', desc: 'Centers around the sport of sumo.'},
 
{name: 'Super Power', desc: 'Prominently features characters with special abili…d normally be physically or logically impossible.'},
 
{name: 'Super Robot', desc: 'Prominently features large robots often piloted by hot-blooded protagonists.'},
 
{name: 'Superhero', desc: 'Prominently features super-powered humans who aim to serve the greater good.'},
 
{name: 'Surfing', desc: 'Centers around surfing as a sport.'},
 
{name: 'Surreal Comedy', desc: 'Prominently features comedic moments that defy casual reasoning, resulting in illogical events.'},
 
{name: 'Survival', desc: 'Centers around the struggle to live in spite of extreme obstacles.'},
 
{name: 'Swimming', desc: 'Centers around the sport of swimming.'},
 
{name: 'Swordplay', desc: 'Prominently features the use of swords in combat.'},
 
{name: 'Table Tennis', desc: 'Centers around the sport of table tennis (also known as "ping pong").'},
 
{name: 'Tanks', desc: 'Prominently features the use of tanks or other armoured vehicles.'},
 
{name: 'Tanned Skin', desc: 'Prominently features characters with tanned skin.'},
 
{name: 'Teacher', desc: 'Protagonist is an educator, usually in a school setting.'},
 
{name: "Teens' Love", desc: 'Sexually explicit love-story between individuals o…y targeting females of teens and young adult age.'},
 
{name: 'Tennis', desc: 'Centers around the sport of tennis.'},
 
{name: 'Terrorism', desc: 'Centers around the activities of a terrorist or terrorist organization.'},
 
{name: 'Time Loop', desc: 'A character is stuck in a repetitive cycle that th…nct from a manipulating time of their own choice.'},
 
{name: 'Time Manipulation', desc: 'Prominently features time-traveling or other time-warping phenomena.'},
 
{name: 'Time Skip', desc: 'Features a gap in time used to advance the story.'},
 
{name: 'Tokusatsu', desc: 'Prominently features elements that resemble special effects in Japanese live-action shows'},
 
{name: 'Tomboy', desc: 'Features a girl who exhibits characteristics or be…onsidered in many cultures to be typical of boys.'},
 
{name: 'Torture', desc: 'The act of deliberately inflicting severe pain or …eself as a punishment or with a specific purpose.'},
 
{name: 'Tragedy', desc: 'Centers around tragic events and unhappy endings.'},
 
{name: 'Trains', desc: 'Prominently features trains.'},
 
{name: 'Transgender', desc: 'Features a character whose gender identity differs from the sex they were assigned at birth.'},
 
{name: 'Travel', desc: 'Centers around character(s) moving between places a significant distance apart.'},
 
{name: 'Triads', desc: 'Centered around Chinese organised crime syndicates.'},
 
{name: 'Tsundere', desc: 'Prominently features a character who acts cold and hostile in order to mask warmer emotions.'},
 
{name: 'Twins', desc: 'Prominently features two or more siblings that were born at one birth.'},
 
{name: 'Unrequited Love', desc: 'One or more characters are experiencing an unrequited love that may or may not be reciprocated.'},
 
{name: 'Urban', desc: 'Partly or completely set in a city.'},
 
{name: 'Urban Fantasy', desc: 'Set in a world similar to the real world, but with…xistence of magic or other supernatural elements.'},
 
{name: 'Vampire', desc: 'Prominently features a character who is a vampire.'},
 
{name: 'Vertical Video', desc: 'Animated works originally created in a vertical as…ch as 9:16), intended for viewing on smartphones.'},
 
{name: 'Veterinarian', desc: 'Prominently features a veterinarian or one of the main characters is a veterinarian.'},
 
{name: 'Video Games', desc: 'Centers around characters playing video games.'},
 
{name: 'Vikings', desc: 'Prominently features Scandinavian seafaring pirates and warriors.'},
 
{name: 'Villainess', desc: 'Centers around or prominently features a villainous noble lady.'},
 
{name: 'Virtual World', desc: 'Partly or completely set in the world inside a video game.'},
 
{name: 'Vocal Synth', desc: 'Features one or more singers or characters that ar…ar examples are Vocaloids, UTAUloids, and CeVIOs.'},
 
{name: 'Volleyball', desc: 'Centers around the sport of volleyball.'},
 
{name: 'VTuber', desc: 'Prominently features a character who is either an actual or fictive VTuber.'},
 
{name: 'War', desc: 'Partly or completely set during wartime.'},
 
{name: 'Werewolf', desc: 'Prominently features a character who is a werewolf.'},
 
{name: 'Wilderness', desc: 'Predominantly features a location with little to n…rted island, a jungle, or a snowy mountain range.'},
 
{name: 'Witch', desc: 'Prominently features a character who is a witch.'},
 
{name: 'Work', desc: 'Centers around the activities of a certain occupation.'},
 
{name: 'Wrestling', desc: 'Centers around the sport of wrestling.'},
 
{name: 'Writing', desc: 'Centers around the profession of writing books or novels.'},
 
{name: 'Wuxia', desc: 'Chinese fiction concerning the adventures of martial artists in Ancient China.'},
 
{name: 'Yakuza', desc: 'Centered around Japanese organised crime syndicates.'},
 
{name: 'Yandere', desc: 'Prominently features a character who is obsessivel…ther, to the point of acting deranged or violent.'},
 
{name: 'Youkai', desc: 'Prominently features supernatural creatures from Japanese folklore.'},
 
{name: 'Yuri', desc: "Prominently features romance between two females, not inherently sexual. Also known as Girls' Love."},
 
{name: 'Zombie', desc: 'Prominently features reanimated corpses which often prey on live humans and turn them into zombies.'},
]