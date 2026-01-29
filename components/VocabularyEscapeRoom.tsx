import React, { useState, useEffect } from 'react';
import useGameSound from '../hooks/useGameSound';
import { Library, ArrowLeft, Archive, ShieldAlert } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

interface Phase {
  id: string; 
  title: string;
  description: string;
  questions: Question[];
}

interface VocabularyEscapeRoomProps {
  unitId?: string; // New prop to handle different units
  onComplete: (score: number) => void;
  onReturn: () => void;
}

// Phases including Units 1, 2, 3, and 4
const PHASES: Phase[] = [
  {
    id: 'u1',
    title: 'Forbidden Library (Unit 1)',
    description: '15 Questions for Unit 1 ONLY.',
    questions: [
      {
        id: 1,
        question: "A ______ family consists of only parents and their children.",
        options: ["nuclear", "extended", "single", "joint"],
        correct_answer: "nuclear",
        explanation: "Key word: 'only parents and their children' -> Nuclear family (gia đình hạt nhân). This is the traditional small family unit common in modern societies. (Gia đình hạt nhân chỉ bao gồm hai thế hệ: bố mẹ và con cái)."
      },
      {
        id: 2,
        question: "Living in an ______ family allows children to bond with grandparents.",
        options: ["nuclear", "extended", "independent", "crowded"],
        correct_answer: "extended",
        explanation: "Key word: 'bond with grandparents' -> Extended family (gia đình đa thế hệ). This type of family includes relatives like grandparents, aunts, and uncles living together. (Gia đình đa thế hệ bao gồm nhiều thế hệ cùng chung sống)."
      },
      {
        id: 3,
        question: "The ______ describes the difference in attitudes between generations.",
        options: ["generation gap", "age limit", "culture shock", "rule"],
        correct_answer: "generation gap",
        explanation: "Key word: 'difference in attitudes between generations' -> Generation gap (khoảng cách thế hệ). It refers to the differences in opinions and values between young and old people. (Khoảng cách thế hệ là sự khác biệt về quan điểm giữa các độ tuổi)."
      },
      {
        id: 4,
        question: "My parents set a 9 p.m. ______.",
        options: ["deadline", "curfew", "schedule", "alarm"],
        correct_answer: "curfew",
        explanation: "Key word: '9 p.m.' (a specific time to be home) -> Curfew (giờ giới nghiêm). A rule requiring someone to be indoors by a certain time. (Giờ giới nghiêm là quy định phải có mặt ở nhà vào giờ đã định)."
      },
      {
        id: 5,
        question: "______ often arise from disagreements.",
        options: ["Conflicts", "Hobbies", "Peace", "Talks"],
        correct_answer: "Conflicts",
        explanation: "Key word: 'disagreements' -> Conflicts (xung đột). Serious disagreements or arguments. (Xung đột nảy sinh từ những bất đồng quan điểm gay gắt)."
      },
      {
        id: 6,
        question: "Teenagers need ______ in their rooms.",
        options: ["privacy", "furniture", "space", "air"],
        correct_answer: "privacy",
        explanation: "Key word: 'in their rooms' -> Privacy (sự riêng tư). The state of being free from public attention or interference. (Sự riêng tư là quyền được ở một mình mà không bị làm phiền)."
      },
      {
        id: 7,
        question: "Good table ______ are important.",
        options: ["styles", "manners", "habits", "looks"],
        correct_answer: "manners",
        explanation: "Collocation: 'Table manners' (phép tắc ăn uống). Polite behavior while eating. (Phép tắc ăn uống là những quy tắc cư xử lịch thiệp khi dùng bữa)."
      },
      {
        id: 8,
        question: "My grandpa is ______; he hates changes.",
        options: ["open", "conservative", "relaxed", "trendy"],
        correct_answer: "conservative",
        explanation: "Key word: 'hates changes' -> Conservative (bảo thủ). Preferring traditional values and resisting change. (Bảo thủ là người thích giữ các giá trị cũ và không thích sự đổi mới)."
      },
      {
        id: 9,
        question: "Live ______ by cooking for yourself.",
        options: ["independently", "dependently", "alone", "richly"],
        correct_answer: "independently",
        explanation: "Key word: 'cooking for yourself' -> Independently (một cách tự lập). Doing things without needing others. (Sống tự lập là có khả năng tự lo cho cuộc sống của mình)."
      },
      {
        id: 10,
        question: "Don't ______ your will on others.",
        options: ["impose", "give", "make", "take"],
        correct_answer: "impose",
        explanation: "Verb usage: 'Impose' (áp đặt). To force someone to accept something. (Áp đặt là việc ép buộc người khác phải chấp nhận ý kiến hoặc mong muốn của mình)."
      },
      {
        id: 11,
        question: "My mom is ______ about rules.",
        options: ["easy", "strict", "funny", "kind"],
        correct_answer: "strict",
        explanation: "Key word: 'about rules' -> Strict (nghiêm khắc). Demanding that rules are obeyed. (Nghiêm khắc là người luôn yêu cầu người khác phải tuân thủ kỷ luật)."
      },
      {
        id: 12,
        question: "Respect different ______.",
        options: ["viewpoints", "sights", "looks", "eyes"],
        correct_answer: "viewpoints",
        explanation: "Vocabulary: 'Viewpoints' (quan điểm). Different ways of looking at a situation. (Quan điểm là những cách nhìn nhận khác nhau về cùng một vấn đề)."
      },
      {
        id: 13,
        question: "Follow in his father's ______.",
        options: ["shoes", "footsteps", "plans", "ways"],
        correct_answer: "footsteps",
        explanation: "Idiom: 'Follow in someone's footsteps' (nối nghiệp/theo bước chân). To do the same thing that someone else did before you. (Nối nghiệp là làm công việc tương tự như người đi trước)."
      },
      {
        id: 14,
        question: "Lack of ______ skills.",
        options: ["soft", "hard", "light", "heavy"],
        correct_answer: "soft",
        explanation: "Term: 'Soft skills' (kỹ năng mềm). Personal attributes that enable someone to interact effectively. (Kỹ năng mềm là những kỹ năng giúp con người tương tác hiệu quả với xã hội)."
      },
      {
        id: 15,
        question: "Who does the ______?",
        options: ["childcare", "childhood", "kids", "play"],
        correct_answer: "childcare",
        explanation: "Vocabulary: 'Childcare' (việc chăm sóc trẻ em). The care of children. (Chăm sóc trẻ em là công việc trông nom và nuôi dưỡng trẻ nhỏ)."
      }
    ]
  },
  {
    id: 'u2',
    title: 'Forbidden Library (Unit 2)',
    description: '15 Questions on Vietnam and ASEAN.',
    questions: [
      {
        id: 1,
        question: "Vietnam became a member of ______ in 1995.",
        options: ["ASEAN", "WHO", "UN", "WTO"],
        correct_answer: "ASEAN",
        explanation: "Key word: '1995' -> ASEAN. Vietnam joined the Association of Southeast Asian Nations in that year. (Việt Nam gia nhập Hiệp hội các quốc gia Đông Nam Á vào năm 1995)."
      },
      {
        id: 2,
        question: "The ASEAN ______ is a legal agreement among the member states.",
        options: ["Charter", "Map", "Book", "List"],
        correct_answer: "Charter",
        explanation: "Key word: 'legal agreement' -> Charter (Hiến chương). The foundational document for the organization. (Hiến chương là văn bản pháp lý nền tảng của tổ chức)."
      },
      {
        id: 3,
        question: "The motto is 'One Vision, One ______, One Community'.",
        options: ["Identity", "Dream", "Future", "Goal"],
        correct_answer: "Identity",
        explanation: "Key phrase: ASEAN motto -> Identity (Bản sắc). 'One Vision, One Identity, One Community'. (Phương châm của ASEAN nhấn mạnh vào một tầm nhìn, một bản sắc, một cộng đồng)."
      },
      {
        id: 4,
        question: "ASEAN members work together in ______.",
        options: ["solidarity", "war", "isolation", "silence"],
        correct_answer: "solidarity",
        explanation: "Key word: 'work together' -> Solidarity (đoàn kết). Unity or agreement of feeling or action. (Đoàn kết là sự thống nhất về tư tưởng và hành động của các thành viên)."
      },
      {
        id: 5,
        question: "The region has a ______ culture and religion.",
        options: ["diverse", "same", "single", "boring"],
        correct_answer: "diverse",
        explanation: "Key word: 'region' (many countries) -> Diverse (đa dạng). Including many different types of people or things. (Khu vực có nền văn hóa và tôn giáo vô cùng đa dạng)."
      },
      {
        id: 6,
        question: "We want to ______ into the global economy.",
        options: ["integrate", "separate", "hide", "run"],
        correct_answer: "integrate",
        explanation: "Verb usage: 'Integrate' (hội nhập). To combine or be combined with something else. (Hội nhập là quá trình kết nối và tham gia vào nền kinh tế thế giới)."
      },
      {
        id: 7,
        question: "ASEAN focuses on economic ______.",
        options: ["cooperation", "fight", "loss", "separation"],
        correct_answer: "cooperation",
        explanation: "Key word: 'economic' -> Cooperation (sự hợp tác). The process of working together to the same end. (ASEAN chú trọng vào việc hợp tác kinh tế giữa các quốc gia thành viên)."
      },
      {
        id: 8,
        question: "A main goal is to maintain regional ______.",
        options: ["stability", "chaos", "change", "noise"],
        correct_answer: "stability",
        explanation: "Key word: 'maintain' -> Stability (sự ổn định). The state of being stable. (Một trong những mục tiêu chính là duy trì sự ổn định của khu vực)."
      },
      {
        id: 9,
        question: "Vietnamese women wear traditional ______ like Ao Dai.",
        options: ["costumes", "foods", "songs", "dances"],
        correct_answer: "costumes",
        explanation: "Key word: 'Ao Dai' -> Costumes (trang phục). A set of clothes in a style typical of a particular country. (Áo dài là một loại trang phục truyền thống đặc trưng của Việt Nam)."
      },
      {
        id: 10,
        question: "Candidates for the scholarship must be ______ of ASEAN.",
        options: ["citizens", "tourists", "bosses", "guests"],
        correct_answer: "citizens",
        explanation: "Key word: 'must be' -> Citizens (công dân). A legally recognized subject or national of a state. (Ứng viên nhận học bổng phải là công dân của các nước ASEAN)."
      },
      {
        id: 11,
        question: "English is the working ______ of ASEAN.",
        options: ["language", "money", "tool", "skill"],
        correct_answer: "language",
        explanation: "Key word: 'working' -> Language (ngôn ngữ). English is used for communication between member states. (Tiếng Anh là ngôn ngữ làm việc chính thức của ASEAN)."
      },
      {
        id: 12,
        question: "We should ______ awareness of ASEAN values.",
        options: ["raise", "rise", "drop", "fall"],
        correct_answer: "raise",
        explanation: "Collocation: 'Raise awareness' (nâng cao nhận thức). To increase knowledge about something. (Chúng ta cần nâng cao nhận thức về các giá trị chung của ASEAN)."
      },
      {
        id: 13,
        question: "The bloc has a population of over 600 ______ people.",
        options: ["million", "thousand", "billion", "hundred"],
        correct_answer: "million",
        explanation: "Fact: Population size -> Million. ASEAN has a large combined population. (Dân số của khối ASEAN lên đến hơn 600 triệu người)."
      },
      {
        id: 14,
        question: "ASEAN was ______ in 1967 in Bangkok.",
        options: ["formed", "found", "made", "done"],
        correct_answer: "formed",
        explanation: "Verb: 'Formed' (được thành lập). To bring into existence. (ASEAN được thành lập vào năm 1967 tại Băng Cốc)."
      },
      {
        id: 15,
        question: "We respect the ______ principles of non-interference.",
        options: ["fundamental", "easy", "hard", "slow"],
        correct_answer: "fundamental",
        explanation: "Key word: 'principles' -> Fundamental (cơ bản/nền tảng). Forming a necessary base or core. (Chúng ta tôn trọng các nguyên tắc nền tảng của tổ chức)."
      }
    ]
  },
  {
    id: 'u3',
    title: 'Forbidden Library (Unit 3)',
    description: '15 Questions on Global Warming.',
    questions: [
      {
        id: 1,
        question: "Carbon dioxide is one of the main ______ gases.",
        options: ["greenhouse", "cooking", "clean", "cooling"],
        correct_answer: "greenhouse",
        explanation: "Term: 'Greenhouse gas' (khí nhà kính). Gases that trap heat in the atmosphere. (Khí nhà kính là loại khí gây ra hiện tượng giữ nhiệt trong khí quyển)."
      },
      {
        id: 2,
        question: "______ is the removal of a forest or stand of trees from land.",
        options: ["Deforestation", "Reforestation", "Afforestation", "Forestry"],
        correct_answer: "Deforestation",
        explanation: "Term: 'removal of forest' -> Deforestation (nạn phá rừng). (Nạn phá rừng là quá trình chặt hạ cây cối và làm mất diện tích rừng)."
      },
      {
        id: 3,
        question: "We should try to reduce our ______ footprint to help the environment.",
        options: ["carbon", "water", "oxygen", "soil"],
        correct_answer: "carbon",
        explanation: "Term: 'Carbon footprint' (dấu chân carbon). The total amount of CO2 released by human activities. (Dấu chân carbon là tổng lượng phát thải khí nhà kính do chúng ta tạo ra)."
      },
      {
        id: 4,
        question: "Burning ______ fuels like coal and oil releases harmful gases.",
        options: ["fossil", "clean", "green", "bio"],
        correct_answer: "fossil",
        explanation: "Term: 'fuels like coal and oil' -> Fossil fuels (nhiên liệu hóa thạch). (Đốt nhiên liệu hóa thạch là nguyên nhân chính gây ra biến đổi khí hậu)."
      },
      {
        id: 5,
        question: "Global warming results in severe climate ______.",
        options: ["change", "exchange", "shift", "move"],
        correct_answer: "change",
        explanation: "Term: 'Climate change' (biến đổi khí hậu). Long-term changes in temperatures and weather patterns. (Sự nóng lên toàn cầu dẫn đến biến đổi khí hậu nghiêm trọng)."
      },
      {
        id: 6,
        question: "Heat-______ gases prevent heat from escaping into space.",
        options: ["trapping", "catching", "holding", "keeping"],
        correct_answer: "trapping",
        explanation: "Vocabulary: 'Heat-trapping' (giữ nhiệt). Used to describe greenhouse gases. (Các khí giữ nhiệt ngăn cản nhiệt lượng thoát ra ngoài vũ trụ)."
      },
      {
        id: 7,
        question: "The melting of polar ice caps causes sea levels to ______.",
        options: ["rise", "raise", "drop", "fall"],
        correct_answer: "rise",
        explanation: "Key word: 'melting ice' -> Rise (dâng lên). Sea levels increase when glaciers melt. (Băng tan làm mực nước biển dâng cao, đe dọa vùng ven biển)."
      },
      {
        id: 8,
        question: "Warmer temperatures can lead to the spread of ______ diseases.",
        options: ["infectious", "healthy", "good", "minor"],
        correct_answer: "infectious",
        explanation: "Vocabulary: 'Infectious diseases' (bệnh truyền nhiễm). Diseases that can be spread easily. (Nhiệt độ tăng cao giúp mầm bệnh và các bệnh truyền nhiễm lây lan nhanh hơn)."
      },
      {
        id: 9,
        question: "Solar and wind power are examples of ______ energy.",
        options: ["renewable", "non-renewable", "limited", "dirty"],
        correct_answer: "renewable",
        explanation: "Term: 'Renewable energy' (năng lượng tái tạo). Energy that comes from natural sources that are not depleted. (Năng lượng tái tạo là nguồn năng lượng vô tận từ thiên nhiên)."
      },
      {
        id: 10,
        question: "A ______ consequence is one that is very serious and bad.",
        options: ["severe", "mild", "small", "tiny"],
        correct_answer: "severe",
        explanation: "Vocabulary: 'Severe' (nghiêm trọng/khốc liệt). Very great or intense. (Hậu quả nghiêm trọng là những ảnh hưởng vô cùng xấu và nặng nề)."
      },
      {
        id: 11,
        question: "Methane is a very potent ______ gas released from landfills.",
        options: ["greenhouse", "noble", "inert", "rare"],
        correct_answer: "greenhouse",
        explanation: "Fact: Methane classification -> Greenhouse gas. It is even stronger than CO2. (Khí Metan là một loại khí nhà kính cực mạnh phát sinh từ các bãi rác)."
      },
      {
        id: 12,
        question: "Large-scale ______ farming contributes significantly to methane emissions.",
        options: ["livestock", "fish", "tree", "flower"],
        correct_answer: "livestock",
        explanation: "Key word: 'methane emissions' -> Livestock farming (chăn nuôi gia súc). (Chăn nuôi gia súc quy mô lớn tạo ra một lượng lớn khí Metan)."
      },
      {
        id: 13, "question": "The ______ effect is necessary for life, but too much is bad.",
        options: ["greenhouse", "cooling", "heating", "freezing"],
        correct_answer: "greenhouse",
        explanation: "Term: 'Greenhouse effect' (hiệu ứng nhà kính). The process by which radiation from a planet's atmosphere warms its surface. (Hiệu ứng nhà kính giúp trái đất ấm áp, nhưng quá mức sẽ gây hại)."
      },
      {
        id: 14,
        question: "We need to cut down on carbon ______ from factories.",
        options: ["emissions", "omissions", "releases", "leaks"],
        correct_answer: "emissions",
        explanation: "Vocabulary: 'Carbon emissions' (sự phát thải carbon). The release of gas into the atmosphere. (Chúng ta cần cắt giảm lượng phát thải carbon từ các nhà máy)."
      },
      {
        id: 15,
        question: "Climate change threatens the ______ of many animal species.",
        options: ["survival", "arrival", "revival", "festival"],
        correct_answer: "survival",
        explanation: "Vocabulary: 'Survival' (sự sống còn). The state of continuing to live or exist. (Biến đổi khí hậu đe dọa sự sống còn của nhiều loài động vật)."
      }
    ]
  },
  {
    id: 'u4',
    title: 'Forbidden Library (Unit 4)',
    description: '15 Questions on World Heritage.',
    questions: [
      {
        id: 1,
        question: "Ha Long Bay was recognized as a World ______ Site by UNESCO.",
        options: ["Heritage", "Park", "House", "View"],
        correct_answer: "Heritage",
        explanation: "Term: 'World Heritage Site' (di sản thế giới). A site recognized for its outstanding value. (Vịnh Hạ Long là một di sản thế giới được UNESCO công nhận)."
      },
      {
        id: 2,
        question: "It is important to ______ our cultural traditions for future generations.",
        options: ["preserve", "destroy", "forget", "sell"],
        correct_answer: "preserve",
        explanation: "Verb: 'Preserve' (bảo tồn). To maintain something in its original state. (Chúng ta cần bảo tồn các giá trị truyền thống cho thế hệ mai sau)."
      },
      {
        id: 3,
        question: "______ heritage includes oral traditions, performing arts, and festivals.",
        options: ["Intangible", "Tangible", "Solid", "Hard"],
        correct_answer: "Intangible",
        explanation: "Term: 'Intangible heritage' (di sản phi vật thể). Cultural practices that cannot be touched. (Di sản phi vật thể bao gồm các lễ hội, nghệ thuật trình diễn và truyền khẩu)."
      },
      {
        id: 4,
        question: "The ______ of the ancient temple took several years to complete.",
        options: ["restoration", "building", "making", "buying"],
        correct_answer: "restoration",
        explanation: "Vocabulary: 'Restoration' (sự phục dựng/trùng tu). The action of returning something to its former condition. (Công việc trùng tu giúp đưa các di tích trở lại vẻ đẹp ban đầu)."
      },
      {
        id: 5,
        question: "Hoi An Ancient Town is famous for its unique ______.",
        options: ["architecture", "food", "cars", "trees"],
        correct_answer: "architecture",
        explanation: "Key word: 'Ancient Town' -> Architecture (kiến trúc). The art or practice of designing and constructing buildings. (Phố cổ Hội An nổi tiếng with phong cách kiến trúc độc đáo)."
      },
      {
        id: 6,
        question: "Trang An Landscape Complex is famous for its limestone ______.",
        options: ["landscape", "city", "town", "road"],
        correct_answer: "landscape",
        explanation: "Key word: 'Trang An' -> Landscape (phong cảnh). All the visible features of an area of countryside or land. (Tràng An nổi tiếng với phong cảnh núi đá vôi hùng vĩ)."
      },
      {
        id: 7,
        question: "The Imperial ______ of Thang Long is an important historical site in Hanoi.",
        options: ["Citadel", "Tower", "Bridge", "Gate"],
        correct_answer: "Citadel",
        explanation: "Key word: 'Thang Long' -> Citadel (Hoàng thành). A fortress, typically on high ground, protecting or dominating a city. (Hoàng thành Thăng Long là một di tích lịch sử quan trọng tại Hà Nội)."
      },
      {
        id: 8,
        question: "My Son Sanctuary is a famous ______ site in Quang Nam.",
        options: ["archaeological", "industrial", "educational", "farming"],
        correct_answer: "archaeological",
        explanation: "Vocabulary: 'Archaeological site' (di chỉ khảo cổ). A place where evidence of past activity is preserved. (Thánh địa Mỹ Sơn là một khu di tích khảo cổ nổi tiếng)."
      },
      {
        id: 9,
        question: "Quan Ho Bac Ninh is a traditional style of ______ singing.",
        options: ["folk", "pop", "rock", "rap"],
        correct_answer: "folk",
        explanation: "Vocabulary: 'Folk singing' (hát dân ca). Music that originates in traditional popular culture. (Quan họ Bắc Ninh là một loại hình dân ca truyền thống của Việt Nam)."
      },
      {
        id: 10,
        question: "UNESCO ______ sites that are of outstanding universal value.",
        options: ["recognizes", "knows", "sees", "looks"],
        correct_answer: "recognizes",
        explanation: "Verb: 'Recognizes' (công nhận). To identify from having encountered before. (UNESCO công nhận các địa danh có giá trị nổi bật toàn cầu)."
      },
      {
        id: 11,
        question: "Ca Tru was added to the list of ______ cultural heritage in need of safeguarding.",
        options: ["intangible", "visible", "clear", "new"],
        correct_answer: "intangible",
        explanation: "Term: 'Intangible cultural heritage' (di sản văn hóa phi vật thể). (Ca trù được liệt vào danh sách di sản văn hóa phi vật thể cần được bảo vệ khẩn cấp)."
      },
      {
        id: 12,
        question: "The national park is home to diverse flora and ______.",
        options: ["fauna", "animals", "fish", "birds"],
        correct_answer: "fauna",
        explanation: "Phrase: 'Flora and fauna' (hệ thực vật và động vật). The plants and animals of a particular region. (Vườn quốc gia là nơi sinh sống của hệ thực vật và động vật đa dạng)."
      },
      {
        id: 13,
        question: "Phong Nha - Ke Bang is known for its ______ values and cave systems.",
        options: ["geological", "price", "cost", "money"],
        correct_answer: "geological",
        explanation: "Vocabulary: 'Geological values' (giá trị địa chất). Related to the study of the earth's physical structure. (Phong Nha - Kẻ Bàng nổi tiếng với các giá trị địa chất và hệ thống hang động)."
      },
      {
        id: 14,
        question: "We must protect the heritage site from ______ damage caused by tourism.",
        options: ["environmental", "good", "nice", "safe"],
        correct_answer: "environmental",
        explanation: "Vocabulary: 'Environmental damage' (thiệt hại môi trường). Harm caused to the natural world. (Chúng ta cần bảo vệ di sản khỏi các tác động tiêu cực đến môi trường)."
      },
      {
        id: 15,
        question: "Son Doong is considered the largest ______ in the world.",
        options: ["cave", "hole", "lake", "river"],
        correct_answer: "cave",
        explanation: "Fact: Son Doong -> Largest cave (hang động lớn nhất). (Sơn Đoòng được coi là hang động tự nhiên lớn nhất thế giới)."
      }
    ]
  }
];

const VocabularyEscapeRoom: React.FC<VocabularyEscapeRoomProps> = ({ unitId = 'u1', onComplete, onReturn }) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);

  const { playCorrect, playWrong } = useGameSound();

  // Find active phase based on prop
  const phase = PHASES.find(p => p.id === unitId) || PHASES[0];
  const totalQuestions = phase.questions.length;

  useEffect(() => {
    if (totalQuestions === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) { 
          setIsGameOver(true); 
          onComplete(0); 
          return 0; 
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onComplete, totalQuestions]);

  const handleSelect = (answer: string) => {
    if (isAnswered || totalQuestions === 0) return;
    const question = phase.questions[currentQuestionIdx];
    
    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (answer === question.correct_answer) { 
      playCorrect(); 
      setScore(s => s + 1); 
    } else { 
      playWrong(); 
    }
  };

  const handleNext = () => {
    if (totalQuestions === 0) return;

    if (currentQuestionIdx < phase.questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setIsAnswered(false);
      setSelectedAnswer(null);
    } else {
      setIsGameOver(true);
      onComplete(Math.round((score / totalQuestions) * 100));
    }
  };

  // If phase has no questions, show cleared state
  if (totalQuestions === 0) {
    return (
      <div className="bg-[#1a0f0a] rounded-[3rem] p-12 md:p-20 text-center shadow-2xl border-4 border-amber-900/20 max-w-2xl mx-auto animate-fadeIn relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10 space-y-10">
          <div className="w-24 h-24 bg-amber-900/20 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-amber-500/20 animate-pulse">
            <Library size={48} />
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter">LIBRARY CLEARED</h2>
            <p className="text-amber-200/40 font-medium italic text-lg leading-relaxed">
              "The ancient inscriptions for {phase.title} have been successfully archived. No further challenges remain in this sector."
            </p>
          </div>
          <button 
            onClick={onReturn} 
            className="w-full bg-amber-600 text-white py-5 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl hover:bg-amber-500 transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <ArrowLeft size={18} />
            <span>Return to Hub</span>
          </button>
        </div>
      </div>
    );
  }

  const question = phase.questions[currentQuestionIdx];

  if (isGameOver) {
    return (
      <div className="bg-slate-900 rounded-2xl p-10 text-center shadow-xl max-w-md mx-auto animate-bounceIn text-white border-4 border-amber-900/30">
        <div className="w-20 h-20 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
          <i className="fa-solid fa-scroll"></i>
        </div>
        <h2 className="text-2xl font-black mb-4 uppercase tracking-wider">LIBRARY SEALED</h2>
        <p className="text-slate-400 mb-8 text-sm italic font-medium">Knowledge successfully archived.</p>
        <div className="bg-amber-500/10 p-6 rounded-2xl border border-amber-500/20 mb-8">
           <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">Mastery Score</p>
           <p className="text-6xl font-black text-amber-500 italic">{Math.round((score/totalQuestions)*100)}%</p>
        </div>
        <button onClick={onReturn} className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg hover:bg-amber-500 transition-all">RETURN TO HUB</button>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 shadow-2xl space-y-10 animate-fadeIn border-4 border-amber-900/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-amber-700/30 rounded-tl-[2.5rem]"></div>
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-amber-700/30 rounded-br-[2.5rem]"></div>

      <div className="flex justify-between items-end border-b-2 border-amber-900/30 pb-6">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em]">{phase.title}</p>
          <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Forbidden Inscription {currentQuestionIdx + 1}/{totalQuestions}</h3>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">SEAL TIME</p>
          <p className={`text-2xl font-mono font-black ${timeLeft < 60 ? 'text-rose-600' : 'text-amber-400'}`}>
            {Math.floor(timeLeft/60)}:{(timeLeft%60).toString().padStart(2, '0')}
          </p>
        </div>
      </div>

      <div className="space-y-12 py-4 relative z-10">
        <div className="bg-black/20 p-8 rounded-[2rem] border border-white/5 shadow-inner">
           <h4 className="text-xl md:text-2xl font-medium text-[#FFF8E1] text-center italic leading-relaxed">
            "{question.question}"
           </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {question.options.map((opt, i) => {
            const isCorrect = opt === question.correct_answer;
            const isSelected = selectedAnswer === opt;
            let styles = "bg-white/5 border-2 border-white/10 text-slate-300 hover:bg-white/10 hover:border-amber-500/50 hover:shadow-2xl";
            if (isAnswered) {
              if (isCorrect) styles = "bg-emerald-900/30 border-emerald-500 text-emerald-100 shadow-2xl scale-[1.02]";
              else if (isSelected) styles = "bg-rose-900/30 border-rose-500 text-rose-100 opacity-80 scale-[0.98]";
              else styles = "bg-transparent border-white/5 text-white/10 pointer-events-none";
            }

            return (
              <button 
                key={i} 
                disabled={isAnswered} 
                onClick={() => handleSelect(opt)} 
                className={`p-6 rounded-[2rem] font-bold text-left transition-all flex items-center shadow-xl group relative overflow-hidden whitespace-normal break-words ${styles}`}
              >
                <div className="absolute left-6 top-1/2 -translate-y-1/2">
                  <span className={`w-10 h-10 rounded-2xl bg-amber-950/50 flex items-center justify-center text-[10px] font-black border-2 transition-colors ${isAnswered && isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'border-amber-700 text-amber-500'}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                </div>
                <span className="text-base font-medium pl-14">{opt}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="space-y-8 animate-slideUp">
            <div className="p-8 bg-amber-950/40 rounded-[2.5rem] border-2 border-amber-900/20 shadow-inner">
              <h5 className="text-[10px] font-black text-amber-500/50 uppercase tracking-[0.4em] mb-4">LIBRARIAN'S NOTES</h5>
              <p className="text-base text-slate-300 font-medium italic">"{question.explanation}"</p>
            </div>
            <button 
              onClick={handleNext} 
              className="w-full bg-[#FFF8E1] text-[#2d1f18] py-5 rounded-[2rem] font-bold text-sm shadow-2xl hover:bg-white transition-all flex items-center justify-center space-x-3 uppercase tracking-[0.2em] border-b-8 border-slate-300"
            >
              <span>{currentQuestionIdx === totalQuestions - 1 ? 'REVEAL MASTER SCORE' : 'PROCEED TO THE NEXT QUESTION ➝'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VocabularyEscapeRoom;