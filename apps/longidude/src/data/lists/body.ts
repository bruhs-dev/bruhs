import { list } from "../list.ts";

// "pair" is exactly two in most adults. Parts only one sex has, and parts people count in different ways, are marked "?".
export default list({
	id: "body",
	one: "body part",
	source: [
		"https://en.wikipedia.org/wiki/List_of_organs_of_the_human_body",
		"https://en.wikipedia.org/wiki/List_of_bones_of_the_human_skeleton",
		"https://en.wikipedia.org/wiki/List_of_skeletal_muscles_of_the_human_body",
	],
	checked: "2026-12-22",
	facts: {
		head: { ask: "body part above the neck", miss: "That one isn't above the neck." },
		inside: { ask: "body part that is inside you", miss: "That one is on the outside." },
		bone: { ask: "body part that is a bone", miss: "That one isn't a bone." },
		arm: { ask: "body part of the arm or hand", miss: "That one isn't part of the arm or hand." },
		leg: { ask: "body part of the leg or foot", miss: "That one isn't part of the leg or foot." },
		pair: { ask: "body part most people have exactly two of", miss: "Most people don't have exactly two of those." },
	},
	filler: ["human", "left", "right"],
	names: `
		*Head | head?
		*Hair | head?
		*Scalp | head
		*Forehead = Brow | head
		*Face | head
		*Eyebrow | head pair
		*Eyelid | head pair?
		*Eyelash = Lash | head
		*Eye = *Eyeball | head pair
		*Pupil | head pair
		Iris | head inside? pair
		Cornea | head pair
		*Retina | head inside pair
		Lens | head inside pair
		Sclera = White of the eye | head pair
		Macula | head inside pair
		Conjunctiva | head pair
		Optic nerve | head inside pair
		Eye socket = Orbit | head inside? pair bone?
		Tear duct | head inside? pair?
		Tear gland = Lacrimal gland | head inside pair
		*Temple | head pair
		*Nose | head
		*Nostril | head pair
		Bridge of the nose = Nose bridge | head
		Tip of the nose | head
		Septum = Nasal septum | head inside?
		Nasal cavity | head inside
		*Sinus | head inside
		*Cheek | head pair
		*Mouth | head
		*Lip | head pair?
		Upper lip | head
		Lower lip = Bottom lip | head
		Philtrum | head
		*Tongue | head inside?
		Taste bud | head inside?
		*Tooth = *Teeth | head inside?
		Molar | head inside?
		Premolar = Bicuspid | head inside?
		Canine = Canine tooth, Eye tooth, Cuspid | head inside?
		Incisor | head inside?
		Front tooth = Front teeth | head inside?
		*Wisdom tooth = Wisdom teeth | head inside?
		Milk tooth = Milk teeth, Baby tooth, Baby teeth | head inside?
		Tooth enamel = Enamel | head inside?
		*Gum | head inside?
		Palate = Roof of the mouth | head inside?
		Hard palate | head inside?
		Soft palate | head inside?
		Uvula | head inside?
		*Tonsil | head? inside pair?
		Adenoid | head inside
		*Jaw | head bone? inside?
		*Chin | head
		Double chin | head?
		Dimple | head pair?
		*Ear | head pair
		*Earlobe = Lobe | head pair
		Outer ear = Pinna, Auricle | head pair
		Middle ear | head inside pair
		Inner ear | head inside pair
		Ear canal | head inside? pair
		*Eardrum = Tympanic membrane | head inside pair
		Cochlea | head inside pair
		Anvil = Incus | head inside bone pair
		Hammer = Malleus | head inside bone pair
		Stirrup = Stapes | head inside bone pair
		Eustachian tube | head inside pair
		Back of the head | head
		Crown = Top of the head | head
		Hairline | head
		Beard = Facial hair | head?
		Moustache = Mustache | head?
		Jowl | head pair?

		*Skull = Cranium | head inside bone?
		*Jawbone = Mandible, Lower jaw, Lower jawbone | head inside bone
		Maxilla = Upper jaw, Upper jawbone | head inside bone? pair?
		*Cheekbone = Zygomatic bone, Zygoma | head inside bone pair
		Nasal bone | head inside bone pair
		Frontal bone | head inside bone
		Parietal bone | head inside bone pair
		Temporal bone | head inside bone pair
		Occipital bone | head inside bone
		Sphenoid = Sphenoid bone | head inside bone
		Ethmoid = Ethmoid bone | head inside bone
		Lacrimal bone | head inside bone pair
		Palatine bone | head inside bone pair
		Vomer | head inside bone
		Hyoid bone = Hyoid | head? inside bone

		*Brain | head inside
		Cerebrum | head inside
		Cerebellum | head inside
		Brain stem | head inside
		Cerebral cortex = Cortex | head inside
		Frontal lobe | head inside pair?
		Parietal lobe | head inside pair?
		Temporal lobe | head inside pair?
		Occipital lobe | head inside pair?
		Thalamus | head inside pair?
		Hypothalamus | head inside
		Hippocampus | head inside pair?
		Amygdala | head inside pair?
		*Pituitary gland = Pituitary | head inside
		Pineal gland | head inside
		Medulla oblongata = Medulla | head inside
		Pons | head inside
		Midbrain | head inside
		Corpus callosum | head inside
		Masseter = Jaw muscle | head inside pair
		Salivary gland = Saliva gland | head inside
		Parotid gland | head inside pair

		*Neck
		Nape = Nape of the neck, Back of the neck, Scruff
		*Throat = Gullet | inside?
		*Adam's apple | inside?
		Larynx = *Voice box | inside
		*Vocal cord = Vocal fold | inside pair?
		Pharynx | inside
		Epiglottis | inside
		*Windpipe = Trachea | inside
		Oesophagus = *Esophagus, Food pipe | inside
		Thyroid gland = *Thyroid | inside
		Parathyroid gland = Parathyroid | inside
		Jugular vein = *Jugular | inside
		Carotid artery = Carotid | inside pair?
		Sternocleidomastoid | inside? pair
		*Lymph node = Lymph gland | inside

		*Shoulder | arm? pair
		*Armpit = Underarm, Axilla | arm? pair
		*Chest = Thorax
		Breast = Boob, Bosom, Bust | pair?
		Nipple | pair
		Areola | pair
		Mammary gland | inside pair?
		*Torso = Trunk
		*Rib | inside bone
		*Rib cage | inside bone?
		Floating rib | inside bone
		*Breastbone = Sternum | inside bone
		*Collarbone = Clavicle | inside bone pair
		*Shoulder blade = Scapula | inside bone pair
		*Heart | inside
		Atrium = Atria | inside pair
		Ventricle | inside pair?
		Heart valve | inside
		*Aorta | inside
		Vena cava | inside pair?
		Coronary artery | inside pair?
		Pulmonary artery | inside pair?
		Pulmonary vein | inside
		*Lung | inside pair
		Bronchus = Bronchi | inside pair?
		Bronchiole = Bronchial tube | inside
		Alveolus = Alveoli, Air sac | inside
		*Diaphragm | inside
		Thymus = Thymus gland | inside
		*Back
		Upper back
		Lower back = Small of the back
		*Spine = *Backbone, Spinal column, Vertebral column | inside bone?
		*Spinal cord | inside
		*Vertebra = Vertebrae | inside bone
		Atlas = Atlas bone | inside bone
		Spinal disc = Spinal disk, Intervertebral disc, Disc, Disk | inside
		Sacrum | inside bone
		*Tailbone = Coccyx | inside bone
		Side = Flank | pair?
		Midriff
		*Waist
		*Belly = *Tummy, Abdomen
		*Belly button = Navel, Tummy button
		Love handle | pair?
		*Stomach | inside
		*Liver | inside
		*Gallbladder | inside
		*Pancreas | inside
		*Spleen | inside
		*Kidney | inside pair
		*Adrenal gland | inside pair
		*Bladder = Urinary bladder | inside
		Ureter | inside pair
		Urethra | inside
		*Appendix | inside
		*Intestine = *Bowel, Gut | inside
		*Small intestine = Small bowel | inside
		*Large intestine = Large bowel | inside
		*Colon | inside
		Duodenum | inside
		Jejunum | inside
		Ileum | inside
		Cecum = Caecum | inside
		*Rectum | inside
		Anus
		Bile duct | inside
		*Hip | leg? pair
		*Pelvis | inside bone?
		Hip bone | inside bone pair
		Ilium | inside bone? pair
		Ischium = Sit bone | inside bone? pair
		Pubis = Pubic bone | inside bone? pair?
		*Groin = Crotch, Loin | leg?
		*Bottom = *Bum, *Butt, Backside, Behind, Rear, Rear end, Posterior, Rump, Derriere, Booty, Tush
		*Buttock = Butt cheek, Bum cheek | leg? pair

		Genitals = Private parts, Privates, Genitalia
		Penis
		Foreskin
		Testicle = Testis, Testes | pair?
		Scrotum
		Prostate = Prostate gland | inside
		Vas deferens = Sperm duct | inside pair?
		Epididymis | inside pair?
		Vagina | inside
		Vulva
		Labia
		Clitoris
		Hymen | inside?
		Womb = Uterus | inside
		Ovary | inside pair?
		Fallopian tube | inside pair?
		Cervix | inside
		Placenta | inside
		Umbilical cord
		Perineum

		*Arm | arm? pair
		Upper arm | arm pair
		*Forearm = Lower arm | arm pair
		*Bicep = *Biceps, Bicep muscle | arm inside? pair
		*Tricep = *Triceps, Tricep muscle | arm inside? pair
		Brachialis | arm inside pair
		Brachioradialis | arm inside pair
		Deltoid = Delt, Shoulder muscle | arm? inside? pair
		Rotator cuff | arm? inside pair
		*Elbow | arm pair
		Elbow joint | arm inside? pair
		Shoulder joint | arm? inside? pair
		Funny bone | arm inside? pair
		*Humerus = Upper arm bone | arm inside bone pair
		Radius | arm inside bone pair
		Ulna | arm inside bone pair
		*Wrist | arm pair
		Wrist bone = Carpal, Carpal bone | arm inside bone
		Scaphoid = Scaphoid bone | arm inside bone pair
		Lunate = Lunate bone | arm inside bone pair
		Triquetrum = Triquetral bone | arm inside bone pair
		Pisiform = Pisiform bone | arm inside bone pair
		Trapezium = Trapezium bone | arm inside bone pair
		Trapezoid = Trapezoid bone | arm inside bone pair
		Capitate = Capitate bone | arm inside bone pair
		Hamate = Hamate bone | arm inside bone pair
		Carpal tunnel | arm inside pair
		*Hand | arm pair
		Back of the hand | arm pair
		*Palm | arm pair
		*Knuckle | arm
		*Finger | arm
		*Thumb | arm pair
		*Index finger = Forefinger, Pointer finger, First finger, Pointer | arm pair
		*Middle finger | arm pair
		*Ring finger | arm pair?
		*Little finger = *Pinky, Pinkie, Pinky finger | arm pair
		*Fingertip | arm
		*Fingernail | arm
		Fingerprint | arm
		Thumbnail | arm pair
		Thumbprint | arm pair
		*Nail | arm leg
		Cuticle | arm leg?
		Nail bed | arm leg
		Metacarpal = Metacarpal bone, Hand bone | arm inside bone
		Finger bone | arm inside bone
		Thumb bone | arm inside bone
		Phalanx = Phalanges | arm leg inside bone
		Radial artery | arm inside pair
		Brachial artery | arm inside pair
		Ulnar nerve | arm inside pair
		Median nerve | arm inside pair
		Radial nerve | arm inside pair

		*Leg | leg? pair
		Lower leg | leg pair
		Upper leg | leg pair
		*Thigh | leg pair
		Inner thigh | leg pair
		*Knee | leg pair
		Knee joint | leg inside? pair
		Hip joint | leg? inside? pair
		Plantar fascia | leg inside pair
		Back of the knee = Knee pit | leg pair
		*Kneecap = Patella | leg inside bone pair
		*Shin | leg pair
		*Calf = *Calves, Calf muscle | leg pair
		*Ankle | leg pair
		*Foot = *Feet | leg pair
		*Heel | leg pair
		*Sole = Sole of the foot | leg pair
		Arch = Arch of the foot, Foot arch | leg pair?
		Instep | leg pair
		Ball of the foot | leg pair
		*Toe | leg
		*Big toe | leg pair
		*Little toe = Pinky toe, Baby toe, Small toe, Pinkie toe | leg pair
		Middle toe | leg pair
		Second toe | leg pair
		*Toenail | leg
		*Thighbone = *Femur | leg inside bone pair
		*Shinbone = Tibia | leg inside bone pair
		Calf bone = Fibula | leg inside bone pair
		Ankle bone = Talus | leg inside bone pair?
		Heel bone = Calcaneus | leg inside bone pair
		Cuboid = Cuboid bone | leg inside bone pair
		Navicular = Navicular bone | leg inside bone pair
		Cuneiform = Cuneiform bone | leg inside bone
		Tarsal = Tarsal bone | leg inside bone
		Metatarsal = Metatarsal bone, Foot bone | leg inside bone
		Toe bone | leg inside bone
		*Hamstring = Hamstring muscle | leg inside? pair?
		Quadriceps = Quad, Quadricep, Thigh muscle | leg inside? pair
		Adductor | leg inside
		Hip flexor | leg? inside
		Gastrocnemius | leg inside pair
		Soleus | leg inside pair
		Sartorius | leg inside pair
		Tibialis anterior = Shin muscle | leg inside pair
		*Achilles tendon = Achilles | leg inside? pair
		Anterior cruciate ligament = Cruciate ligament, ~ACL | leg inside pair?
		Medial collateral ligament = ~MCL | leg inside pair?
		Meniscus | leg inside
		IT band = Iliotibial band | leg inside pair
		Femoral artery | leg inside pair
		Sciatic nerve | leg? inside pair

		Abs = Ab, Abdominals, Abdominal muscle, Six-pack, Stomach muscle, Rectus abdominis | inside?
		Oblique | inside?
		Pec = Pectoral, Chest muscle, Pectoralis major | inside? pair?
		Lat = Latissimus dorsi | inside? pair
		Trapezius = Trap | inside? pair
		Rhomboid | inside
		Glute = Gluteus maximus, Gluteal muscle | leg? inside? pair?
		Psoas | inside pair?
		Serratus anterior | inside pair
		Intercostal muscle = Intercostal | inside
		Pelvic floor | inside

		*Skin
		Epidermis
		Dermis | inside?
		Pore
		Hair follicle = Follicle | inside?
		Oil gland = Sebaceous gland | inside?
		Sweat gland | inside?
		*Bone | inside bone?
		*Bone marrow = Marrow | inside
		*Muscle | inside
		*Tendon | inside
		*Ligament | inside
		*Cartilage | inside
		*Joint | inside?
		*Nerve | inside
		*Vein | inside
		*Artery | inside
		*Capillary | inside
		*Blood vessel | inside
		Gland | inside
		*Organ | inside?
		*Limb | arm? leg?
		Digit | arm? leg?
		*Skeleton | inside bone?
		Fat = Body fat | inside?
		Sphincter | inside
		Body hair
		Armpit hair = Underarm hair | arm?
		Pubic hair
		Nose hair | head inside?
		Fontanelle = Soft spot | head
		Cervical vertebra = Neck bone | inside bone
		Thoracic vertebra | inside bone
		Lumbar vertebra | inside bone
		Gonad | pair?
		Heart chamber = Chamber of the heart | inside
	`,
	wrong: [
		{ say: ["Blood", "Sweat", "Saliva", "Spit", "Mucus", "Snot", "Tears", "Urine", "Bile", "Earwax"], why: "That's something the body makes, not a body part." },
		{ say: ["Nervous system", "Digestive system", "Immune system", "Circulatory system", "Respiratory system"], why: "That's a whole system, made of many body parts." },
		{ say: ["Beak", "Tail", "Wing", "Paw", "Claw", "Fin", "Hoof", "Fur", "Horn"], why: "People don't have one of those." },
	],
});
