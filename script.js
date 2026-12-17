 
const questions = [
  {
    q: "Which statement regarding the use of Thionamide drugs (methimazole and propylthiouracil) for treatment of hyperthyroidism is true?",
    o: ["Methimazole is the preferred drug in patients with Autoimmune Thyroiditis", "Methimazole can cause agranulocytosis", "Methimazole can cause tachycardia", "Methimazole is well tolerated in pregnancy"],
    a: 1
  },
  {
    q: "Diagnostic criteria for prediabetes is:",
    o: ["Fasting glycemia 126 mg/dl, OGTT >140 mg/dl, HbA1c >6.5%", "Fasting glycemia 120 mg/dl, OGTT >140 mg/dl, HbA1c >6.5%", "Fasting glycemia 115-120 mg/dl, OGTT >120 mg/dl, HbA1c >7.0%", "Fasting glycemia 100-125 mg/dl, OGTT 140-199 mg/dl, HbA1c 5.7-6.4%"],
    a: 3
  },
  {
    q: "A woman suffers severe bleeding during delivery, then becomes unable to breastfeed and has no normal menstrual cycles. Which pathological lesion is most likely?",
    o: ["Pituitary necrosis (Sheehan syndrome)", "Subacute thyroiditis", "Metastatic choriocarcinoma", "Insulitis"],
    a: 0
  },
  {
    q: "Vasopressin secretion is regulated by:",
    o: ["Osmoreceptors", "Portal system", "Ventromedial axons", "Paraventricular axons"],
    a: 0
  },
  {
    q: "Luteinizing hormone stimulates:",
    o: ["Cortisol synthesis", "Testosterone synthesis", "Hirsutism", "Artificial labour"],
    a: 1
  },
  {
    q: "A 55-year-old woman breaks her femur while walking. Her last menstrual cycle was eight years ago. What do you suspect?",
    o: ["Hyperprolactinemia", "Osteoporosis", "Metastatic cancer", "Osteomyelitis"],
    a: 1
  },
  {
    q: "A man has blurred vision, polyuria, polydipsia, weight loss, high fasting glucose and high C-peptide. Which type of diabetes is most likely?",
    o: ["Type 1 diabetes", "MODY", "Type 2 diabetes", "LADA"],
    a: 2
  },
  {
    q: "A comatose patient has blood glucose of 780 mg/dl, glucosuria and no ketonuria. What is the most likely diagnosis?",
    o: ["Neuroendocrine tumour secreting insulin", "Ketoacidosis", "Cushing syndrome", "Hyperosmolar coma"],
    a: 3
  },
  {
    q: "Luteinizing hormone stimulates:",
    o: ["Lactation", "Labour", "Ovulation", "Sweatiness"],
    a: 2
  },
  {
    q: "Which statement concerning medullary thyroid carcinoma is true?",
    o: ["It is the most common type of thyroid cancer", "It is derived from parafollicular cells of the thyroid", "Pituitary tumours are frequently associated with it", "It is derived from follicular cells of the thyroid"],
    a: 1
  },
  {
    q: "The most characteristic feature of chronic cholecystitis is:",
    o: ["Diarrhoea", "Night pain", "Acholia", "Intolerance of fatty food", "Belching with rotten egg taste"],
    a: 3
  },
  {
    q: "Which of the following is most informative for the evaluation of liver cirrhosis?",
    o: ["Albumin", "Alpha-globulin", "Beta-globulin", "Gamma-globulin"],
    a: 0
  },
  {
    q: "Contraction of the gallbladder is induced by:",
    o: ["Gastrin", "Secretin", "Cholecystokinin", "Pancreatic juice"],
    a: 2
  },
  {
    q: "For liver failure, all are characteristic EXCEPT:",
    o: ["Hypoprothrombinemia", "Hypoproduction of antihemolytic factors", "Hyperbilirubinemia", "Haemorrhage syndrome", "ALT and AST are normal in the blood"],
    a: 4
  },
  {
    q: "What is the volume of fluid that the gallbladder can accommodate?",
    o: ["10 ml to 30 ml", "30 ml to 50 ml", "50 ml to 70 ml", "70 ml to 100 ml"],
    a: 1
  },
  {
    q: "Characteristic for biliary cirrhosis is EXCEPT:",
    o: ["Hyperbilirubinemia", "Xanthelasma", "Osteoporosis", "Urobilinuria", "Bilirubinuria"],
    a: 3
  },
  {
    q: "Hydrochloric acid helps the absorption of:",
    o: ["Vitamin B12", "Calcium", "Iron", "Protein", "All of them"],
    a: 4
  },
  {
    q: "Liver function is EXCEPT:",
    o: ["Storage", "Detoxication", "Excretory", "Exocrine", "Metabolic"],
    a: 3
  },
  {
    q: "Plasma protein is made by which organ?",
    o: ["Liver", "Spleen", "Stomach", "Thyroid"],
    a: 0
  },
  {
    q: "Which of the following may be the major mediator of satiety and food intake?",
    o: ["Somatostatin", "Acetylcholine", "Gastrin", "Cholecystokinin"],
    a: 3
  },
  {
    q: "Fever, dysuria, pyuria and hematuria suggest the diagnosis of:",
    o: ["Urinary tract infection", "Acute nephritic syndrome", "Nephrotic syndrome", "Systemic lupus erythematosus", "Diabetic nephropathy"],
    a: 0
  },
  {
    q: "A 6-year-old boy has periorbital oedema, 4+ protein in urine and oval fat bodies. Which renal lesion is most likely?",
    o: ["Mesangial immune complex deposition", "Hyperplastic arteriolosclerosis", "Podocyte foot process effacement", "Glomerular crescent formation"],
    a: 2
  },
  {
    q: "Why is creatinine not the most accurate method of measuring GFR?",
    o: ["It is both filtered and secreted in the proximal tubule", "It is secreted by renal tubules", "It is reabsorbed by renal tubules", "It is neither filtered nor reabsorbed in the proximal tubule"],
    a: 0
  },
  {
    q: "A pregnant woman is breathing rapidly. Which change is expected in an arterial blood gas test?",
    o: ["Respiratory alkalosis", "Metabolic acidosis", "Respiratory acidosis", "Metabolic alkalosis"],
    a: 0
  },
  {
    q: "A 7-year-old boy is admitted with recurrent vomiting. Which acid-base disorder is expected?",
    o: ["Respiratory alkalosis", "Metabolic acidosis", "Respiratory acidosis", "Metabolic alkalosis"],
    a: 3
  },
  {
    q: "Which of the following is an extrarenal manifestation of autosomal dominant polycystic kidney disease?",
    o: ["Colonic diverticula", "Intracranial aneurysm", "Mitral valve prolapse", "All of the above"],
    a: 3
  },
  {
    q: "Which of the following is NOT a feature of nephrotic syndrome?",
    o: ["Peripheral oedema", "Macrohematuria", "Hypoalbuminemia", "Hypercholesterolemia", "Proteinuria >3.5 g/24 h"],
    a: 1
  },
  {
    q: "Which statement is correct about urinary tract infections in pediatric patients?",
    o: ["They are more common in younger children", "After 1 year of age girls are at higher risk than boys", "Constipation increases the risk for UTI", "Vesicoureteral reflux increases the risk for UTI", "All of the above"],
    a: 4
  },
  {
    q: "All are possible features of autosomal dominant polycystic kidney disease EXCEPT:",
    o: ["Liver cysts", "Hypertension", "Bilateral kidney enlargement", "Thyroid disease", "Intracranial cerebral aneurysm"],
    a: 3
  },
  {
    q: "The most common causative agent of urinary tract infection is:",
    o: ["E. coli", "Candida", "Pseudomonas aeruginosa", "Adenovirus", "BK virus"],
    a: 0
  },
  {
    q: "A patient has late-stage acute intestinal obstruction due to sigmoid colon cancer. What is the most rational medical approach?",
    o: ["Examination and surgery within 48-72 hours", "Acute conservative therapy", "Emergency surgery with sigmoid colon resection and end-to-end anastomosis", "Preparation for surgery during 2-3 hours followed by Hartmann's operation"],
    a: 3
  },
  {
    q: "Treatment of Clostridium difficile colitis includes:",
    o: ["Metronidazole or vancomycin orally", "Ceftriaxone injections", "Insulin therapy", "Penicillin injections"],
    a: 0
  },
  {
    q: "In congenital diverticula:",
    o: ["All layers of the bowel are present in the wall of the diverticulum", "There is no muscularis layer present in the diverticulum", "There is no mucous layer present in the diverticulum", "All of them"],
    a: 0
  },
  {
    q: "Which statement about Crohn's disease is FALSE?",
    o: ["Can affect any part of the GI tract", "Nausea and vomiting are not usually seen", "More commonly seen in smokers", "Can cause fistulas, fissures and strictures in the bowel"],
    a: 1
  },
  {
    q: "Clinical presentation of chronic anal fissure is characterized by:",
    o: ["Pain after defecation", "Poor bleeding during defecation", "Both of them", "None of them"],
    a: 2
  },
  {
    q: "Crohn's disease:",
    o: ["Can affect any part of the gastrointestinal tract from the lips to the anal margin", "Can affect only rectum and colon", "Can affect only duodenum", "Can affect only ileum"],
    a: 0
  },
  {
    q: "Cushing's syndrome results from the effects of:",
    o: ["Chronically increased cortisol levels", "Chronically decreased cortisol levels", "Aldosterone deficiency", "None of them"],
    a: 0
  },
  {
    q: "The most common cause of an acute abdomen in young adults is:",
    o: ["Acute appendicitis", "Acute cholecystitis", "Inguinal hernia strangulation", "Adhesions and bands"],
    a: 0
  },
  {
    q: "Which investigation should be used for differential diagnosis of acute intestinal obstruction and perforated gastric ulcer?",
    o: ["Laparoscopy", "Stomach roentgenoscopy", "Plain radioscopy", "Gastroscopy"],
    a: 2
  },
  {
    q: "Ulcerative colitis is a disease of:",
    o: ["Duodenum", "Ileum and colon", "All parts of the GI tract can be affected", "Rectum and colon"],
    a: 3
  },
  {
    q: "Which laboratory abnormality indicates subclinical thyrotoxicosis?",
    o: ["Normal FT4 and FT3, decreased TSH", "Normal FT4 and FT3, increased TSH", "Normal TSH, decreased FT4 and FT3", "Normal TSH, increased FT4 and FT3"],
    a: 0
  },
  {
    q: "Circadian rhythm affects one of the following:",
    o: ["Insulin", "C peptide", "Prolactin", "Growth factor"],
    a: 2
  },
  {
    q: "Which pituitary cells produce prolactin?",
    o: ["Acidophils", "Basophils", "Dental cells", "Infraorbital cells"],
    a: 0
  },
  {
    q: "Which hormonally active cancer causes hypoglycemia?",
    o: ["Vipoma", "Insulinoma", "Gastrinoma", "Glucagonoma"],
    a: 1
  },
  {
    q: "Dopamine:",
    o: ["Stimulates prolactin secretion", "Inhibits prolactin secretion", "Inhibits adenosine secretion", "Reduces acetylcholine secretion"],
    a: 1
  },
  {
    q: "A woman has an irregularly enlarged thyroid gland and a scan shows increased uptake in one area. Which complication is she most likely to develop?",
    o: ["Thyrotoxicosis", "Papillary carcinoma", "Medullary carcinoma", "Hypothyroidism"],
    a: 0
  },
  {
    q: "A woman has insomnia, diarrhoea, fine tremor, TSH 8.8 and total thyroxine 15.1. What is the most likely diagnosis according to the question bank?",
    o: ["Graves disease", "Pituitary adenoma", "Chronic thyroiditis", "Prior thyroidectomy"],
    a: 1
  },
  {
    q: "A man drinks up to 20 litres of water daily and has high serum osmolality. Deficiency of which hormone is most likely?",
    o: ["Vasopressin", "Oxytocin", "Insulin", "Growth hormone"],
    a: 0
  },
  {
    q: "Somatostatin inhibits the action of:",
    o: ["TSH", "FSH", "LH", "Prolactin"],
    a: 0
  },
  {
    q: "Which of the following does NOT cause petechiae?",
    o: ["Vitamin C deficiency", "Vitamin K deficiency", "Thrombocytopenia", "Lymphocytopenia"],
    a: 3
  },
  {
    q: "Which vitamin deficiency causes prolonged coagulation?",
    o: ["Vitamin C", "Vitamin B12", "Vitamin A", "Vitamin K"],
    a: 3
  },
  {
    q: "The daily volume of bile secreted by the liver ranges from:",
    o: ["50 to 100 ml", "250 to 300 ml", "300 to 400 ml", "500 to 600 ml", "900 to 1000 ml"],
    a: 4
  },
  {
    q: "Indirect hyperbilirubinemia is NOT characteristic of:",
    o: ["Gilbert syndrome", "Hemolytic anaemia", "Mechanic (posthepatic) icterus", "Crigler-Najjar syndrome"],
    a: 2
  },
  {
    q: "Which marker indicates hepatic encephalopathy?",
    o: ["Albumin", "Bilirubin", "Ammonia", "Creatinine", "All of them"],
    a: 2
  },
  {
    q: "The main reason for GI bleeding is:",
    o: ["Oesophagitis", "Erosive gastritis", "Gastric ulcer", "Duodenal ulcer"],
    a: 3
  },
  {
    q: "Which medications are associated with reactive gastropathy?",
    o: ["Aspirin and NSAIDs", "Oral iron", "Oral potassium", "Alcohol", "All of them"],
    a: 4
  },
  {
    q: "Which complication of gallstone disease is most rapidly fatal?",
    o: ["Biliary colic", "Cholecystitis", "Gallstone ileus", "Pancreatitis"],
    a: 3
  },
  {
    q: "Polycystic kidney disease is thought to be primarily due to a genetic abnormality of:",
    o: ["Cilia function", "Cell division", "Tubular membrane structure", "Epithelial permeability", "Sodium transport"],
    a: 0
  },
  {
    q: "A man passes a calcium oxalate stone. What is the most appropriate way to prevent further stone formation according to the question bank?",
    o: ["Restriction of dietary oxalate", "Restriction of dietary protein", "Restriction of dietary calcium", "Restriction of dietary sodium", "Restriction of dietary potassium"],
    a: 3
  },
  {
    q: "Patients with chronic kidney disease typically develop:",
    o: ["Hemolytic anaemia", "Macrocytic anaemia", "Aplastic anaemia", "Hypochromic, microcytic anaemia", "Normochromic, normocytic anaemia"],
    a: 4
  }
];

// Quiz variables
let currentQuestion = 0;
let score = 0;
let answered = new Array(questions.length).fill(false);
let selectedAnswers = new Array(questions.length).fill(null);

// HTML elements
const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const progressBar = document.getElementById("progress-bar");

const previousBtn = document.getElementById("previous-btn");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");

// Hide old Check Answer button because answers are checked instantly
if (checkBtn) {
  checkBtn.style.display = "none";
}

function showQuestion() {
  const item = questions[currentQuestion];

  questionNumber.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  questionElement.textContent = item.q;

  progressBar.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  optionsElement.innerHTML = "";
  feedbackElement.textContent = "";
  feedbackElement.className = "";

  item.o.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option";

    // Show correct and incorrect colours after answering
    if (answered[currentQuestion]) {
      label.classList.add("disabled");

      if (index === item.a) {
        label.classList.add("correct");
      }

      if (
        index === selectedAnswers[currentQuestion] &&
        index !== item.a
      ) {
        label.classList.add("incorrect");
      }
    }

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;

    radio.checked = selectedAnswers[currentQuestion] === index;
    radio.disabled = answered[currentQuestion];

    // Check answer immediately when user selects an option
    radio.addEventListener("change", () => {
      if (answered[currentQuestion]) return;

      selectedAnswers[currentQuestion] = index;
      answered[currentQuestion] = true;

      if (index === item.a) {
        score++;
      }

      if (scoreDisplay) {
        scoreDisplay.textContent = `Score: ${score}`;
      }

      showQuestion();
    });

    const text = document.createElement("span");
    text.textContent =
      `${String.fromCharCode(65 + index)}. ${option}`;

    label.appendChild(radio);
    label.appendChild(text);
    optionsElement.appendChild(label);
  });

  if (answered[currentQuestion]) {
    showFeedback();
  }

  previousBtn.disabled = currentQuestion === 0;

  nextBtn.textContent =
    currentQuestion === questions.length - 1 ? "Finish" : "Next";
}

function showFeedback() {
  const correctAnswer = questions[currentQuestion].a;
  const selectedAnswer = selectedAnswers[currentQuestion];

  if (selectedAnswer === correctAnswer) {
    feedbackElement.textContent = "Correct answer! Well done.";
    feedbackElement.className = "feedback-correct";
  } else {
    feedbackElement.textContent =
      `Incorrect. Correct answer: ${String.fromCharCode(65 + correctAnswer)}. ${questions[currentQuestion].o[correctAnswer]}`;

    feedbackElement.className = "feedback-wrong";
  }
}

// Previous button
previousBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
});

// Next button
nextBtn.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    finishQuiz();
  }
});

// Finish quiz and show final score
function finishQuiz() {
  if (answered.some(value => !value)) {
    const remaining =
      answered.filter(value => !value).length;

    feedbackElement.textContent =
      `You still have ${remaining} unanswered question(s).`;

    feedbackElement.className = "feedback-wrong";
    return;
  }

  questionNumber.textContent = "Completed";

  questionElement.classList.add("hidden");
  optionsElement.classList.add("hidden");
  feedbackElement.classList.add("hidden");

  document.querySelector(".buttons").classList.add("hidden");
  document.querySelector(".progress").classList.add("hidden");

  const result = document.getElementById("result");
  result.classList.remove("hidden");

  const percentage =
    Math.round((score / questions.length) * 100);

  document.getElementById("final-score").textContent =
    `Your score: ${score} / ${questions.length} (${percentage}%)`;
}

// Restart quiz
document.getElementById("restart-btn").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;

  if (scoreDisplay) {
    scoreDisplay.textContent = "Score: 0";
  }

  answered = new Array(questions.length).fill(false);
  selectedAnswers = new Array(questions.length).fill(null);

  questionElement.classList.remove("hidden");
  optionsElement.classList.remove("hidden");
  feedbackElement.classList.remove("hidden");

  document.querySelector(".buttons").classList.remove("hidden");
  document.querySelector(".progress").classList.remove("hidden");

  document.getElementById("result").classList.add("hidden");

  showQuestion();
});

// Start quiz
showQuestion();