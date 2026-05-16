import { Quiz, QuizTopic } from './types';

// Syllabus Topics Definition
export const syllabusTopics: QuizTopic[] = [
    // Beginner Level (Class 5-9)
    {
        id: 'beg-intro',
        name: 'Introduction to AYUSH',
        level: 'Beginner',
        system: 'Ayurveda',
        description: 'Basics of AYUSH systems and their origin.',
        syllabus: ['Full form of AYUSH', 'Origin of Ayurveda', 'Basic definitions']
    },
    {
        id: 'beg-plants',
        name: 'Basic Medicinal Plants',
        level: 'Beginner',
        system: 'Ayurveda',
        description: 'Identification and uses of common plants like Tulsi and Neem.',
        syllabus: ['Common names', 'Visual identification', 'Simple uses']
    },
    {
        id: 'beg-remedies',
        name: 'Home Remedies',
        level: 'Beginner',
        system: 'Ayurveda',
        description: 'Simple kitchen remedies for common ailments.',
        syllabus: ['Turmeric for wounds', 'Ginger for cold', 'Honey for cough']
    },

    // Intermediate Level (Class 10-12)
    {
        id: 'int-basics',
        name: 'Ayurveda Basics',
        level: 'Intermediate',
        system: 'Ayurveda',
        description: 'Core concepts of Ayurveda including Doshas.',
        syllabus: ['Tridosha theory (Vata, Pitta, Kapha)', 'Five Elements (Pancha Mahabhuta)']
    },
    {
        id: 'int-body',
        name: 'Human Body & Doshas',
        level: 'Intermediate',
        system: 'Ayurveda',
        description: 'Understanding body constitution and balance.',
        syllabus: ['Prakruti analysis', 'Role of Agni', 'Dhatus (Tissues)']
    },
    {
        id: 'int-cultivation',
        name: 'Cultivation & Harvesting',
        level: 'Intermediate',
        system: 'Ayurveda',
        description: 'Methods to grow and harvest medicinal plants.',
        syllabus: ['Soil preparation', 'Sowing seasons', 'Harvesting techniques']
    },

    // Advanced Level (Professional)
    {
        id: 'adv-panchakarma',
        name: 'Panchakarma',
        level: 'Advanced',
        system: 'Ayurveda',
        description: 'The five detoxification therapies.',
        syllabus: ['Vamana', 'Virechana', 'Basti', 'Nasya', 'Raktamokshana']
    },
    {
        id: 'adv-formulations',
        name: 'Ayurvedic Formulations',
        level: 'Advanced',
        system: 'Ayurveda',
        description: 'Preparation of complex medicines.',
        syllabus: ['Churnas', 'Asavas', 'Arishtas', 'Bhasmas']
    },
    {
        id: 'adv-disease',
        name: 'Disease & Herbal Treatment',
        level: 'Advanced',
        system: 'Ayurveda',
        description: 'Clinical application of herbs for diseases.',
        syllabus: ['Diabetes management', 'Arthritis treatment', 'Skin disorders']
    },
    // New Beginner Topics
    {
        id: 'beg-habits',
        name: 'Healthy Daily Habits',
        level: 'Beginner',
        system: 'Ayurveda',
        description: 'Ayurvedic guide to a healthy daily routine (Dinacharya).',
        syllabus: ['Waking up time (Brahma Muhurta)', 'Oral hygiene', 'Exercise & Bath']
    },
    {
        id: 'beg-spices',
        name: 'Kitchen Spices as Medicine',
        level: 'Beginner',
        system: 'Ayurveda',
        description: 'Healing power of common Indian spices.',
        syllabus: ['Cumin (Jeera) benefits', 'Black Pepper uses', 'Coriander cooling properties']
    },
    // New Intermediate Topics
    {
        id: 'int-diet',
        name: 'Diet & Nutrition (Ahara)',
        level: 'Intermediate',
        system: 'Ayurveda',
        description: 'The six tastes and mindful eating practices.',
        syllabus: ['Six Tastes (Shad Rasa)', 'Incompatible foods (Viruddha Ahara)', 'Mindful eating']
    },
    {
        id: 'int-seasons',
        name: 'Seasonal Regimen (Ritucharya)',
        level: 'Intermediate',
        system: 'Ayurveda',
        description: 'Adapting lifestyle according to seasons.',
        syllabus: ['Summer regimen', 'Monsoon care', 'Winter diet']
    },
    // New Advanced Topics
    {
        id: 'adv-diagnosis',
        name: 'Diagnosis Methods (Pariksha)',
        level: 'Advanced',
        system: 'Ayurveda',
        description: 'Clinical examination and diagnosis techniques.',
        syllabus: ['Pulse diagnosis (Nadi)', 'Eight-fold examination', 'Tongue analysis']
    },
    {
        id: 'adv-rasashastra',
        name: 'Rasa Shastra',
        level: 'Advanced',
        system: 'Ayurveda',
        description: 'Medicinal use of metals and minerals.',
        syllabus: ['Purification (Shodhana)', 'Incineration (Marana)', 'Safe usage']
    }
];

export const comprehensiveQuizzes: Quiz[] = [
    // Beginner Quizzes
    {
        id: 'quiz-beg-intro',
        topicId: 'beg-intro',
        title: 'AYUSH Introduction Quiz',
        level: 'Beginner',
        system: 'Ayurveda',
        questions: [
            { id: 'q1', question: 'What does the "A" in AYUSH stand for?', options: ['Allopathy', 'Ayurveda', 'Acupuncture', 'Aroma'], correctAnswer: 1 },
            { id: 'q2', question: 'Which of these is NOT part of AYUSH?', options: ['Yoga', 'Unani', 'Surgery', 'Siddha'], correctAnswer: 2 },
            { id: 'q3', question: 'Ayurveda is native to which country?', options: ['China', 'India', 'Egypt', 'Greece'], correctAnswer: 1 },
            { id: 'q4', question: 'Ayurveda focuses on balance of?', options: ['Money', 'Mind, Body, Spirit', 'Politics', 'Technology'], correctAnswer: 1 },
            { id: 'q5', question: 'The "Y" in AYUSH stands for?', options: ['Youth', 'Yoga', 'Yeast', 'Yard'], correctAnswer: 1 },
            { id: 'q6', question: 'Siddha system originated in?', options: ['North India', 'South India (Tamil Nadu)', 'West Bengal', 'Gujarat'], correctAnswer: 1 },
            { id: 'q7', question: 'Homeopathy was developed in?', options: ['India', 'Germany', 'USA', 'Japan'], correctAnswer: 1 },
            { id: 'q8', question: 'Unani medicine is based on teachings from?', options: ['Greece/Arab', 'China', 'Russia', 'Australia'], correctAnswer: 0 },
            { id: 'q9', question: 'Which ministry governs AYUSH in India?', options: ['Ministry of Health', 'Ministry of AYUSH', 'Ministry of Education', 'Ministry of Agriculture'], correctAnswer: 1 },
            { id: 'q10', question: 'The main goal of Ayurveda is?', options: ['To perform surgery', 'To prevent disease & promote health', 'To make money', 'To suppress symptoms'], correctAnswer: 1 }
        ]
    },
    {
        id: 'quiz-beg-plants',
        topicId: 'beg-plants',
        title: 'Basic Plants Quiz',
        level: 'Beginner',
        system: 'Ayurveda',
        questions: [
            { id: 'q1', question: 'Which plant is known as "Holy Basil"?', options: ['Neem', 'Tulsi', 'Mint', 'Coriander'], correctAnswer: 1 },
            { id: 'q2', question: 'Neem is primarily used for?', options: ['Cooking', 'Making sweets', 'Skin health & antiseptic', 'Perfume'], correctAnswer: 2 },
            { id: 'q3', question: 'Aloe Vera gel is good for?', options: ['Burns and skin', 'Eye sight', 'Hearing', 'Bone strength'], correctAnswer: 0 },
            { id: 'q4', question: 'Turmeric is known for its __ color?', options: ['Blue', 'Green', 'Yellow/Orange', 'Red'], correctAnswer: 2 },
            { id: 'q5', question: 'Which part of the Ginger plant do we use?', options: ['Flower', 'Leaf', 'Rhizome (Root)', 'Seed'], correctAnswer: 2 },
            { id: 'q6', question: 'Amla is rich in which Vitamin?', options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], correctAnswer: 1 },
            { id: 'q7', question: 'Mint (Pudina) helps in?', options: ['Digestion', 'Hair growth', 'Healing wounds', 'Bone repair'], correctAnswer: 0 },
            { id: 'q8', question: 'Which tree is called the "Village Pharmacy"?', options: ['Banyan', 'Peepal', 'Neem', 'Mango'], correctAnswer: 2 },
            { id: 'q9', question: 'Curry leaves are good for?', options: ['Hair health', 'Skin fairness', 'Height growth', 'None'], correctAnswer: 0 },
            { id: 'q10', question: 'Hibiscus flower is used for?', options: ['Hair care', 'Cooking curry', 'Making furniture', 'Cleaning floor'], correctAnswer: 0 }
        ]
    },
    {
        id: 'quiz-beg-remedies',
        topicId: 'beg-remedies',
        title: 'Home Remedies Quiz',
        level: 'Beginner',
        system: 'Ayurveda',
        questions: [
            { id: 'q1', question: 'For a sore throat, it is good to gargle with?', options: ['Cold water', 'Salt water', 'Sugar water', 'Milk'], correctAnswer: 1 },
            { id: 'q2', question: 'Clove oil is used for?', options: ['Headache', 'Toothache', 'Stomach ache', 'Back pain'], correctAnswer: 1 },
            { id: 'q3', question: 'Turmeric milk is drunk for?', options: ['Healing injury & immunity', 'Staying awake', 'Cooling down', 'Weight gain'], correctAnswer: 0 },
            { id: 'q4', question: 'Honey and Lemon are good for?', options: ['Cough and cold', 'Fracture', 'Burns', 'Bleeding'], correctAnswer: 0 },
            { id: 'q5', question: 'Applying Aloe Vera gel helps with?', options: ['Sunburn', 'Headache', 'Fever', 'Toothache'], correctAnswer: 0 },
            { id: 'q6', question: 'Fennel seeds (Saunf) are eaten after meals for?', options: ['Taste', 'Digestion', 'Sleep', 'Energy'], correctAnswer: 1 },
            { id: 'q7', question: 'Ginger tea helps with?', options: ['Nausea and cold', 'Vision', 'Hair fall', 'Skin rash'], correctAnswer: 0 },
            { id: 'q8', question: 'Ajwain (Carom seeds) is good for?', options: ['Eye pain', 'Stomach gas/pain', 'Ear pain', 'Knee pain'], correctAnswer: 1 },
            { id: 'q9', question: 'Which oil is good for head massage and cooling?', options: ['Mustard oil', 'Coconut oil', 'Petrol', 'Kerosene'], correctAnswer: 1 },
            { id: 'q10', question: 'Eucalyptus oil helps in?', options: ['Clearing blocked nose', 'Digestion', 'Healing cuts', 'Growing hair'], correctAnswer: 0 }
        ]
    },

    // Intermediate Quizzes
    {
        id: 'quiz-int-basics',
        title: 'Ayurveda Basics Quiz',
        level: 'Intermediate',
        system: 'Ayurveda',
        topicId: 'int-basics',
        questions: [
            { id: 'q1', question: 'What are the three Doshas?', options: ['Sattva, Rajas, Tamas', 'Vata, Pitta, Kapha', 'Earth, Water, Fire', 'Prana, Tejas, Ojas'], correctAnswer: 1 },
            { id: 'q2', question: 'Vata dosha is composed of?', options: ['Air + Ether', 'Fire + Water', 'Earth + Water', 'Fire + Air'], correctAnswer: 0 },
            { id: 'q3', question: 'Pitta dosha is primarily responsible for?', options: ['Structure', 'Movement', 'Metabolism/Digestion', 'Lubrication'], correctAnswer: 2 },
            { id: 'q4', question: 'Kapha dosha provides?', options: ['Change', 'Heat', 'Structure and Stability', 'Lightness'], correctAnswer: 2 },
            { id: 'q5', question: 'Everything in the universe is made of how many elements (Mahabhutas)?', options: ['3', '4', '5', '7'], correctAnswer: 2 },
            { id: 'q6', question: 'Ayurveda defines health as a balance of?', options: ['Doshas', 'Agni', 'Dhatus & Malas', 'All of the above'], correctAnswer: 3 },
            { id: 'q7', question: 'Which text is a primary source of Ayurveda?', options: ['Ramayana', 'Charaka Samhita', 'Mahabharata', 'Yoga Sutras'], correctAnswer: 1 },
            { id: 'q8', question: 'The principle "Like increases Like" means?', options: ['Heat treats heat', 'Cold treats heat', 'Opposites balance', 'Similar qualities increase dosha'], correctAnswer: 3 },
            { id: 'q9', question: 'Dinacharya refers to?', options: ['Seasonal routine', 'Daily routine', 'Night routine', 'Eating routine'], correctAnswer: 1 },
            { id: 'q10', question: 'Ritucharya refers to?', options: ['Daily routine', 'Seasonal routine', 'Yoga routine', 'Sleep routine'], correctAnswer: 1 }
        ]
    },
    {
        id: 'quiz-int-body',
        title: 'Body & Doshas Quiz',
        level: 'Intermediate',
        system: 'Ayurveda',
        topicId: 'int-body',
        questions: [
            { id: 'q1', question: 'There are how many Dhatus (tissues) in Ayurveda?', options: ['3', '5', '7', '9'], correctAnswer: 2 },
            { id: 'q2', question: 'The first Dhatu formed after digestion is?', options: ['Rasa (Plasma)', 'Rakta (Blood)', 'Mamsa (Muscle)', 'Asthi (Bone)'], correctAnswer: 0 },
            { id: 'q3', question: 'Ojas refers to?', options: ['Waste product', 'Vital essence/Immunity', 'Digestive fire', 'Gas'], correctAnswer: 1 },
            { id: 'q4', question: 'Ama is?', options: ['Vital energy', 'Toxic undigested waste', 'Digestive juice', 'Muscle tissue'], correctAnswer: 1 },
            { id: 'q5', question: 'Agni primarily refers to?', options: ['Mental fire', 'Digestive fire', 'Physical fire', 'Emotional fire'], correctAnswer: 1 },
            { id: 'q6', question: 'An individual\'s unique constitution is called?', options: ['Vikruti', 'Prakruti', 'Manas', 'Atma'], correctAnswer: 1 },
            { id: 'q7', question: 'Excess Vata can lead to?', options: ['Heat and anger', 'Weight gain', 'Dryness and anxiety', 'Oiliness'], correctAnswer: 2 },
            { id: 'q8', question: 'Excess Pitta can lead to?', options: ['Constipation', 'Inflammation and acidity', 'Lethargy', 'Fear'], correctAnswer: 1 },
            { id: 'q9', question: 'Excess Kapha can lead to?', options: ['Insomnia', 'Hyperactivity', 'Congestion and weight gain', 'Dry skin'], correctAnswer: 2 },
            { id: 'q10', question: 'Tongue diagnosis helps reveal?', options: ['Future', 'State of internal organs', 'Height', 'Nothing'], correctAnswer: 1 }
        ]
    },
    {
        id: 'quiz-int-cultivation',
        title: 'Cultivation Quiz',
        level: 'Intermediate',
        system: 'Ayurveda',
        topicId: 'int-cultivation',
        questions: [
            { id: 'q1', question: 'Which soil is best for Ashwagandha?', options: ['Clay', 'Sandy loam', 'Rocky', 'Marshy'], correctAnswer: 1 },
            { id: 'q2', question: 'When is the best time to harvest roots?', options: ['Flowering stage', 'When plant dries up/dormant', 'Seedling stage', 'Monsoon'], correctAnswer: 1 },
            { id: 'q3', question: 'Vrikshayurveda refers to?', options: ['Ayurveda for humans', 'Ayurveda for plants/agriculture', 'Ayurveda for animals', 'Surgery'], correctAnswer: 1 },
            { id: 'q4', question: 'Organic farming avoids?', options: ['Compost', 'Water', 'Synthetic pesticides', 'Sunlight'], correctAnswer: 2 },
            { id: 'q5', question: 'Vermicompost is made using?', options: ['Cows', 'Earthworms', 'Chemicals', 'Birds'], correctAnswer: 1 },
            { id: 'q6', question: 'Crop rotation helps in?', options: ['Depleting soil', 'Maintaining soil fertility', 'Increasing pests', 'Reducing water'], correctAnswer: 1 },
            { id: 'q7', question: 'Mulching is used to?', options: ['Increase weeds', 'Retain soil moisture', 'Dry the soil', 'Kill plants'], correctAnswer: 1 },
            { id: 'q8', question: 'Which is a natural pesticide?', options: ['DDT', 'Neem Oil', 'Urea', 'Plastic'], correctAnswer: 1 },
            { id: 'q9', question: 'Hydroponics means growing plants in?', options: ['Soil', 'Water with nutrients', 'Air', 'Sand'], correctAnswer: 1 },
            { id: 'q10', question: 'GMP in herbal manufacturing stands for?', options: ['Good Manufacturing Practices', 'General Medicine Production', 'Green Market Products', 'Global Medicine Plan'], correctAnswer: 0 }
        ]
    },

    // Advanced Quizzes
    {
        id: 'quiz-adv-panchakarma',
        title: 'Panchakarma Quiz',
        level: 'Advanced',
        system: 'Ayurveda',
        topicId: 'adv-panchakarma',
        questions: [
            { id: 'q1', question: 'Which is NOT one of the five Panchakarma therapies?', options: ['Vamana', 'Virechana', 'Abhyanga', 'Basti'], correctAnswer: 2 },
            { id: 'q2', question: 'Vamana (therapeutic vomiting) is best for which dosha?', options: ['Vata', 'Pitta', 'Kapha', 'All'], correctAnswer: 2 },
            { id: 'q3', question: 'Virechana (purgation) targets which dosha?', options: ['Vata', 'Pitta', 'Kapha', 'None'], correctAnswer: 1 },
            { id: 'q4', question: 'Basti (enema) is the primary treatment for?', options: ['Vata disorders', 'Pitta disorders', 'Kapha disorders', 'Skin disease'], correctAnswer: 0 },
            { id: 'q5', question: 'Nasya involves administration of medicine through?', options: ['Mouth', 'Nose', 'Ears', 'Eyes'], correctAnswer: 1 },
            { id: 'q6', question: 'Raktamokshana is?', options: ['Bloodletting/Purification', 'Oil massage', 'Steam bath', 'Fasting'], correctAnswer: 0 },
            { id: 'q7', question: 'Shirodhara involves?', options: ['Pouring oil on forehead', 'Full body massage', 'Steam therapy', 'Foot massage'], correctAnswer: 0 },
            { id: 'q8', question: 'Sneha Basti uses primarily?', options: ['Herbal decoction', 'Oil/Ghee', 'Water', 'Milk'], correctAnswer: 1 },
            { id: 'q9', question: 'Before Panchakarma, Purvakarma is done. It includes?', options: ['Snehana & Swedana', 'Surgery', 'Fasting', 'Dancing'], correctAnswer: 0 },
            { id: 'q10', question: 'The recovery phase after Panchakarma is called?', options: ['Rasayana', 'Paschat Karma', 'Pradhana Karma', 'Karma Yoga'], correctAnswer: 1 }
        ]
    },
    {
        id: 'quiz-adv-formulations',
        title: 'Formulations Quiz',
        level: 'Advanced',
        system: 'Ayurveda',
        topicId: 'adv-formulations',
        questions: [
            { id: 'q1', question: 'Triphala is a combination of?', options: ['Amla, Haritaki, Bibhitaki', 'Ginger, Pepper, Long Pepper', 'Neem, Tulsi, Aloe', 'Turmeric, Ginger, Garlic'], correctAnswer: 0 },
            { id: 'q2', question: 'Trikatu consists of?', options: ['Three fruits', 'Three pungents (Ginger, Black Pepper, Pippali)', 'Three salts', 'Three sugars'], correctAnswer: 1 },
            { id: 'q3', question: 'Chyawanprash is a?', options: ['Avaleha (Elected/Jam)', 'Asava (Fermented)', 'Churna (Powder)', 'Taila (Oil)'], correctAnswer: 0 },
            { id: 'q4', question: 'Asavas and Arishtas are?', options: ['Pastes', 'Self-fermented liquids', 'Ash', 'Tablets'], correctAnswer: 1 },
            { id: 'q5', question: 'Bhasma refers to?', options: ['Herbal paste', 'Calcined ash of metals/minerals', 'Decoction', 'Juice'], correctAnswer: 1 },
            { id: 'q6', question: 'Kwatha means?', options: ['Powder', 'Decoction', 'Pill', 'Oil'], correctAnswer: 1 },
            { id: 'q7', question: 'Guggulu formulations are primarily used for?', options: ['Pain and inflammation', 'Cooling body', 'Increasing weight', 'Sleep'], correctAnswer: 0 },
            { id: 'q8', question: 'Anupana means?', options: ['Main drug', 'Vehicle/Medium to take medicine with', 'Side effect', 'Diet'], correctAnswer: 1 },
            { id: 'q9', question: 'Taila preparations use which base?', options: ['Water', 'Oil', 'Ghee', 'Honey'], correctAnswer: 1 },
            { id: 'q10', question: 'Ghrita preparations use which base?', options: ['Oil', 'Ghee (Clarified Butter)', 'Milk', 'Water'], correctAnswer: 1 }
        ]
    },
    {
        id: 'quiz-adv-disease',
        title: 'Clinical Treatment Quiz',
        level: 'Advanced',
        system: 'Ayurveda',
        topicId: 'adv-disease',
        questions: [
            { id: 'q1', question: 'Which herb is key for diabetes (Madhumeha)?', options: ['Guduchi', 'Gurmar/Meshashringi', 'Ashwagandha', 'Shatavari'], correctAnswer: 1 },
            { id: 'q2', question: 'Arjuna bark is famous for?', options: ['Heart health', 'Kidney stones', 'Liver tonic', 'Brain tonic'], correctAnswer: 0 },
            { id: 'q3', question: 'Punarnava is excellent for?', options: ['Kidney and swelling', 'Heart', 'Lungs', 'Bones'], correctAnswer: 0 },
            { id: 'q4', question: 'Brahmi and Shankhpushpi are?', options: ['Medhya Rasayanas (Brain tonics)', 'Pain killers', 'Laxatives', 'Digestives'], correctAnswer: 0 },
            { id: 'q5', question: 'Guduchi (Giloy) is best for?', options: ['Immunity and fever', 'Fractures', 'Hair loss', 'Toothache'], correctAnswer: 0 },
            { id: 'q6', question: 'Shatavari is primarily a tonic for?', options: ['Men', 'Women/Female reproductive system', 'Children', 'Elderly only'], correctAnswer: 1 },
            { id: 'q7', question: 'Ashwagandha is mainly acted as?', options: ['Rasayana & Vajikarana', 'Vamana', 'Lekhana', 'Bhedana'], correctAnswer: 0 },
            { id: 'q8', question: 'Kutaja is specific for?', options: ['Headache', 'Dysentery/Diarrhea', 'Cough', 'Fever'], correctAnswer: 1 },
            { id: 'q9', question: 'Vasavaleha is used for?', options: ['Respiratory disorders', 'Skin disease', 'Joint pain', 'Eye disease'], correctAnswer: 0 },
            { id: 'q10', question: 'Triphala Guggulu is often used in?', options: ['Fever', 'Hemorrhoids and fistula', 'Cold', 'Insomnia'], correctAnswer: 1 }
        ]
    },
    // New Beginner Quizzes
    {
        id: 'quiz-beg-habits',
        title: 'Healthy Habits Quiz',
        level: 'Beginner',
        system: 'Ayurveda',
        topicId: 'beg-habits',
        questions: [
            { id: 'q1', question: 'What is the best time to wake up according to Ayurveda?', options: ['Midnight', 'Just before sunrise (Brahma Muhurta)', 'Noon', 'Late morning'], correctAnswer: 1 },
            { id: 'q2', question: 'Tongue scraping removes?', options: ['Taste buds', 'Ama (Toxins) & Bacteria', 'Saliva', 'Teeth'], correctAnswer: 1 },
            { id: 'q3', question: 'Drinking warm water in the morning helps?', options: ['Flush toxins', 'Increase weight', 'Cause cold', 'Sleep better'], correctAnswer: 0 },
            { id: 'q4', question: 'Oil pulling (Gandusha) is good for?', options: ['Oral health & teeth', 'Hair growth', 'Knee pain', 'Vision'], correctAnswer: 0 },
            { id: 'q5', question: 'Abhyanga refers to?', options: ['Self-massage with oil', 'Fasting', 'Sleeping', 'Running'], correctAnswer: 0 },
            { id: 'q6', question: 'Which meal should be the largest/heaviest?', options: ['Breakfast', 'Lunch', 'Dinner', 'Midnight snack'], correctAnswer: 1 },
            { id: 'q7', question: 'Sleeping during the day is generally?', options: ['Recommended', 'Avoided (except in summer/elderly)', 'Mandatory', 'Good for everyone'], correctAnswer: 1 },
            { id: 'q8', question: 'Vyayama (Exercise) should be done up to?', options: ['Full exhaustion', 'Half of one\'s capacity/strength', 'Pain starts', 'Collapse'], correctAnswer: 1 },
            { id: 'q9', question: 'Nasya (Nasal drops) helps in?', options: ['Clearing head & sinuses', 'Stomach pain', 'Leg cramps', 'Finger pain'], correctAnswer: 0 },
            { id: 'q10', question: 'Dinner should be eaten?', options: ['Just before sleeping', '2-3 hours before sleep', 'In the middle of the night', 'Skipped always'], correctAnswer: 1 }
        ]
    },
    {
        id: 'quiz-beg-spices',
        title: 'Kitchen Spices Quiz',
        level: 'Beginner',
        system: 'Ayurveda',
        topicId: 'beg-spices',
        questions: [
            { id: 'q1', question: 'Jeera (Cumin) is mainly used for?', options: ['Coloring food', 'Digestion', 'Sweetening', 'Cooling'], correctAnswer: 1 },
            { id: 'q2', question: 'Black Pepper is good for?', options: ['Enhancing bio-availability & digestion', 'Cooling body', 'Weight gain', 'Sleep'], correctAnswer: 0 },
            { id: 'q3', question: 'Coriander seeds (Dhania) have a?', options: ['Heating effect', 'Cooling effect', 'Spicy effect', 'Bitter effect'], correctAnswer: 1 },
            { id: 'q4', question: 'Fenugreek (Methi) helps in?', options: ['Managing blood sugar', 'Improving vision', 'Hearing', 'Memory'], correctAnswer: 0 },
            { id: 'q5', question: 'Asafoetida (Hing) is used to prevent?', options: ['Gas and bloating', 'Hair fall', 'Fever', 'Eye infection'], correctAnswer: 0 },
            { id: 'q6', question: 'Cardamom (Elaichi) is good for?', options: ['Bad breath & digestion', 'Joint pain', 'Skin rash', 'Fracture'], correctAnswer: 0 },
            { id: 'q7', question: 'Cinnamon (Dalchini) helps regulate?', options: ['Blood sugar', 'Height', 'Eye color', 'Hair length'], correctAnswer: 0 },
            { id: 'q8', question: 'Mustard seeds are commonly used for?', options: ['Tempering (Tadka)', 'Making juice', 'Desserts', 'Face pack'], correctAnswer: 0 },
            { id: 'q9', question: 'Saffron (Kesar) is known for?', options: ['Enhancing complexion & immunity', 'Weight gain', 'Sleepiness', 'Cooling'], correctAnswer: 0 },
            { id: 'q10', question: 'Nutmeg (Jaiphal) can help with?', options: ['Insomnia/Sleep', 'Running fast', 'Improving eyesight', 'Strong bones'], correctAnswer: 0 }
        ]
    },
    // New Intermediate Quizzes
    {
        id: 'quiz-int-diet',
        title: 'Diet & Nutrition Quiz',
        level: 'Intermediate',
        system: 'Ayurveda',
        topicId: 'int-diet',
        questions: [
            { id: 'q1', question: 'How many Rasas (Tastes) are there in Ayurveda?', options: ['4', '5', '6', '7'], correctAnswer: 2 },
            { id: 'q2', question: 'Which taste is composed of Earth + Water?', options: ['Sweet (Madhura)', 'Sour (Amla)', 'Salt (Lavana)', 'Pungent (Katu)'], correctAnswer: 0 },
            { id: 'q3', question: 'Pungent (Spicy) taste increases which dosha?', options: ['Kapha', 'Pitta & Vata', 'Only Vata', 'Kapha & Pitta'], correctAnswer: 1 },
            { id: 'q4', question: 'Bitter taste (Tikta) is best for?', options: ['Detoxification & purifying blood', 'Building muscle', 'Gaining weight', 'Hydration'], correctAnswer: 0 },
            { id: 'q5', question: 'Viruddha Ahara means?', options: ['Incompatible food combinations', 'Tasty food', 'Healthy food', 'Foreign food'], correctAnswer: 0 },
            { id: 'q6', question: 'Combining Milk with Fish is considered?', options: ['Healthy', 'Viruddha Ahara (Incompatible)', 'Good for digestion', 'Tasty'], correctAnswer: 1 },
            { id: 'q7', question: 'Honey should never be?', options: ['Eaten raw', 'Heated/Cooked', 'Mixed with water', 'Licked'], correctAnswer: 1 },
            { id: 'q8', question: 'We should drink water?', options: ['Before meals only', 'After meals only', 'Sip by sip during meals', 'Gallons at once'], correctAnswer: 2 },
            { id: 'q9', question: 'Overeating leads to formation of?', options: ['Ojas', 'Ama (Toxins)', 'Muscle', 'Bone'], correctAnswer: 1 },
            { id: 'q10', question: 'Sattvic diet promotes?', options: ['Clarity & peace of mind', 'Anger', 'Lethargy', 'Greed'], correctAnswer: 0 }
        ]
    },
    {
        id: 'quiz-int-seasons',
        title: 'Seasonal Habits Quiz',
        level: 'Intermediate',
        system: 'Ayurveda',
        topicId: 'int-seasons',
        questions: [
            { id: 'q1', question: 'Visarga Kala (Northern Solstice) is considered?', options: ['Debilitating period', 'Strengthening period', 'Neutral', 'None'], correctAnswer: 1 },
            { id: 'q2', question: 'In Summer (Grishma), one should avoid?', options: ['Spicy & salty foods', 'Sweet drinks', 'Cool places', 'Nap'], correctAnswer: 0 },
            { id: 'q3', question: 'During Monsoon (Varsha), which dosha is aggravated?', options: ['Vata', 'Pitta', 'Kapha', 'None'], correctAnswer: 0 },
            { id: 'q4', question: 'In Winter (Hemanta), digestive fire (Agni) is?', options: ['Weak', 'Strong', 'Variable', 'Absent'], correctAnswer: 1 },
            { id: 'q5', question: 'Sharad Ritu (Autumn) is associated with aggravation of?', options: ['Vata', 'Pitta', 'Kapha', 'All'], correctAnswer: 1 },
            { id: 'q6', question: 'Udwartana (Dry powder massage) is good in?', options: ['Summer', 'Spring (Kapha season)', 'Autumn', 'Night'], correctAnswer: 1 },
            { id: 'q7', question: 'Day sleep is allowed in?', options: ['Winter', 'Summer', 'Monsoon', 'Spring'], correctAnswer: 1 },
            { id: 'q8', question: 'Introduction of sudden changes in diet/lifestyle should be?', options: ['Done immediately', 'Done gradually (Padamshika Krama)', 'Never done', 'Random'], correctAnswer: 1 },
            { id: 'q9', question: 'Best season for Vamana therapy?', options: ['Spring (Vasant)', 'Summer', 'Winter', 'Monsoon'], correctAnswer: 0 },
            { id: 'q10', question: 'Best season for Virechana therapy?', options: ['Autumn (Sharad)', 'Spring', 'Winter', 'Summer'], correctAnswer: 0 }
        ]
    },
    // New Advanced Quizzes
    {
        id: 'quiz-adv-diagnosis',
        title: 'Diagnosis Methods Quiz',
        level: 'Advanced',
        system: 'Ayurveda',
        topicId: 'adv-diagnosis',
        questions: [
            { id: 'q1', question: 'Nadi Pariksha refers to?', options: ['Tongue diagnosis', 'Pulse diagnosis', 'Eye diagnosis', 'Skin diagnosis'], correctAnswer: 1 },
            { id: 'q2', question: 'In Nadi Pariksha, the index finger detects?', options: ['Vata', 'Pitta', 'Kapha', 'Blood'], correctAnswer: 0 },
            { id: 'q3', question: 'Ashtavidha Pariksha means?', options: ['Three-fold exam', 'Five-fold exam', 'Eight-fold exam', 'Ten-fold exam'], correctAnswer: 2 },
            { id: 'q4', question: 'Mutra Pariksha involves examination of?', options: ['Stool', 'Urine', 'Sweat', 'Saliva'], correctAnswer: 1 },
            { id: 'q5', question: 'Darshana, Sparshana, Prashna are?', options: ['Three steps of manufacturing', 'Three methods of clinical examination', 'Three types of surgery', 'Three books'], correctAnswer: 1 },
            { id: 'q6', question: 'A coated tongue usually indicates?', options: ['Good health', 'Ama (Toxins) / Indigestion', 'Hunger', 'Thirst'], correctAnswer: 1 },
            { id: 'q7', question: 'Drik Pariksha is examination of?', options: ['Eyes/Vision', 'Ears', 'Nose', 'Skin'], correctAnswer: 0 },
            { id: 'q8', question: 'Which finger detects Pitta pulse?', options: ['Index', 'Middle', 'Ring', 'Thumb'], correctAnswer: 1 },
            { id: 'q9', question: 'Examination of Stool is called?', options: ['Mala Pariksha', 'Mutra Pariksha', 'Nadi Pariksha', 'Jihva Pariksha'], correctAnswer: 0 },
            { id: 'q10', question: 'Diagnosis of disease is called?', options: ['Nidana', 'Chikitsa', 'Pathya', 'Aushadha'], correctAnswer: 0 }
        ]
    },
    {
        id: 'quiz-adv-rasashastra',
        title: 'Rasa Shastra Quiz',
        level: 'Advanced',
        system: 'Ayurveda',
        topicId: 'adv-rasashastra',
        questions: [
            { id: 'q1', question: 'Rasa Shastra deals primarily with?', options: ['Plant medicine', 'Metals & Minerals (Herbo-mineral)', 'Surgery', 'Massage'], correctAnswer: 1 },
            { id: 'q2', question: 'Mercury is known as?', options: ['Rasa / Parada', 'Gandhaka', 'Loha', 'Tamra'], correctAnswer: 0 },
            { id: 'q3', question: 'Shodhana means?', options: ['Killing', 'Purification/Detoxification', 'Burning', 'Eating'], correctAnswer: 1 },
            { id: 'q4', question: 'Marana is the process of?', options: ['Purification', 'Incineration/Calcination to Bhasma', 'Washing', 'Grinding'], correctAnswer: 1 },
            { id: 'q5', question: 'Bhasma should float on water. This test is called?', options: ['Varitar', 'Rekhapurnatva', 'Apunarbhava', 'Niruttha'], correctAnswer: 0 },
            { id: 'q6', question: 'Chandraprabha Vati helps in?', options: ['Urinary & Reproductive disorders', 'Broken bones', 'Hair fall', 'Ear pain'], correctAnswer: 0 },
            { id: 'q7', question: 'Shilajit is a?', options: ['Plant', 'Mineral/Exudate from rocks', 'Animal product', 'Synthetic chemical'], correctAnswer: 1 },
            { id: 'q8', question: 'Triphala Guggulu contains?', options: ['Gold', 'Silver', 'Guggulu resin + Triphala', 'Mercury'], correctAnswer: 2 },
            { id: 'q9', question: 'Bavana refers to?', options: ['Wet grinding with liquid media', 'Frying', 'Boiling', 'Drying'], correctAnswer: 0 },
            { id: 'q10', question: 'Yantra in Rasa Shastra means?', options: [' मंत्र (Mantra)', 'Instrument/Apparatus', 'Medicine', 'Doctor'], correctAnswer: 1 }
        ]
    }
];
