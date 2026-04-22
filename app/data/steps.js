export const steps = [
  {
    id: "main_goal",
    title: "What’s your main goal right now?",
    subtitle: "Select the primary focus for your personalized wellness journey.",
    type: "single",
    options: [
      "Lose fat",
      "Tone and tighten",
      "Improve fitness and energy",
      "Stay consistent"
    ]
  },
  {
    id: "biggest_struggle",
    title: "What’s been your biggest struggle?",
    subtitle: "Understanding your challenges helps us build a plan that acutally works for you.",
    type: "single",
    options: [
      "I can’t stay consistent",
      "I don’t know what workouts to do",
      "I don’t see results anymore",
      "I feel tired or low energy",
      "I’ve gained weight recently"
    ]
  },
  {
    id: "fitness_level",
    title: "What’s your fitness level?",
    subtitle: "We'll use this to calibrate the intensity and technicality of your personalized wellness roadmap.",
    type: "single",
    options: ["Beginner", "Intermediate", "Advanced"]
  },
  {
    id: "strength_training",
    title: "Have you strength trained before?",
    subtitle: "Select the primary focus for your personalized wellness journey.",
    type: "single",
    options: ["Never", "A little", "Yes, regularly"]
  },
  {
    id: "training_days_per_week",
    title: "How many days per week can you commit to training?",
    subtitle: "Select your ideal frequency for your personalized wellness journey.",
    type: "single",
    options: ["2-3 days", "3-4 days", "4-5 days", "5+ days"]
  },
  {
    id: "amount_of_time_you_can_commit_to_training_daily",
    title: "What’s the ideal amount of time you can commit to training daily?",
    subtitle: "Select your ideal duration for your personalized wellness journey.",
    type: "single",
    options: ["15-20 min", "20-30 min", "30-45 min", "45+ min"]
  },
  {
    id: "equipment_do_you_have_access_to",
    title: "What equipment do you have access to?",
    subtitle: "Select all that apply.",
    type: "multiple",
    options: [
      "Dumbbells",
      "Resistance bands",
      "Bench or step",
      "Bodyweight only"
    ]
  },
  {
    id: "age_range",
    title: "What age range are you in?",
    subtitle: "Help us tailor your physiological profile for optimal results.",
    type: "single",
    options: ["Under 30", "30-39", "40-49", "50-59", "60+"]
  },
  {
    id: "currently_using_weight_loss_medications",
    title: "Are you currently using weight loss medications?",
    subtitle: "Help us tailor your nutrition and recovery protocol to your biology.",
    type: "single",
    options: [
      "Yes, for fat loss",
      "Yes, microdosing",
      "No",
      "Considering it"
    ]
  },
  {
    id: "injuries",
    title: `Do you have any injuries or
areas to be mindful of?`,
    subtitle: "Select all that apply.",
    type: "multiple",
    options: ["Knees", "Back", "Shoulders", "Hips", "None", "Other"]
  },
  {
    id: "nutrition_help",
    title: "Would you like help with your nutrition?",
    subtitle: "Choose how you would like to nourish your progress.",
    type: "single",
    options: [
      "Recipes only",
      "Recipes + meal plans",
      "No, just workouts"
    ]
  },
  {
    id: "food_preferences",
    title: "How do you prefer to eat?",
    subtitle: "Choose dietary lifestyleChoose the dietary path that best reflects your lifestyle.",
    type: "single",
    options: [
      "Vegan",
      "Vegetarian",
      "Pescatarian",
      "Omnivore",
      "Raw",
      "Other"
    ]
  },
  {
    id: "biggest_food_challenges",
    title: "What’s your biggest challenge with food?",
    subtitle: "Understanding your relationship with nutrition helps us tailor your plan.",
    type: "single",
    options: [
      "Overeating",
      "Snacking",
      "Emotional eating",
      "Not structured",
      "Don’t know what to eat"
    ]
  },
  {
    id: "success_look_like_for_you_in_the_next_12_weeks",
    title: "What would success look like for you in the next 12 weeks?",
    subtitle: "Choose what matters most to you.",
    type: "single",
    options: [
      "Losing weight",
      "Building muscle",
      "Confidence",
      "Health",
      "More energy"
    ]
  },
  {
    id: 15,
    title: "On a scale of 1–10, how committed are you right now?",
    subtitle: "",
    type: "slider",
    min: 1,
    max: 10
  }
];