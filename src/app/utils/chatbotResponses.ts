// AI Chatbot knowledge base for plant care assistance

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface KnowledgeBase {
  [key: string]: string[];
}

const knowledgeBase: KnowledgeBase = {
  // Disease related
  'blight tomato late early potato': [
    'Late blight and early blight are fungal diseases affecting tomatoes and potatoes. Late blight causes dark, water-soaked lesions with white fungal growth, while early blight shows concentric ring patterns.',
    'For blight treatment, apply copper-based or chlorothalonil fungicides, remove infected leaves, improve air circulation, and avoid overhead watering. Prevent by using resistant varieties and crop rotation.',
  ],
  'rust corn wheat leaf': [
    'Rust diseases appear as reddish-brown or orange pustules on leaves. Common in corn and wheat, they reduce photosynthesis and yield.',
    'Control rust by applying triazole fungicides, planting resistant varieties, and monitoring weather conditions. Remove infected plant material and maintain proper plant spacing.',
  ],
  'bacterial spot pepper disease': [
    'Bacterial spot causes small dark spots with yellow halos on pepper leaves and fruits. It spreads through water splash and infected seeds.',
    'Manage bacterial spot with copper bactericides, disease-free seeds, crop rotation (3-4 years), and drip irrigation. Avoid working with wet plants.',
  ],
  'scab apple fungal': [
    'Apple scab is a fungal disease causing olive-green to black spots on leaves and fruit, with velvety lesions and fruit cracking.',
    'Control apple scab with captan or myclobutanil sprays, remove fallen leaves, prune for air circulation, and use resistant varieties. Apply preventive fungicides early.',
  ],
  
  // Watering
  'water watering irrigation over under': [
    'Proper watering is crucial for plant health. Most plants need 1-2 inches of water per week, depending on soil type, weather, and growth stage.',
    'Water early morning at soil level using drip irrigation when possible. Check soil moisture 2-3 inches deep before watering. Overwatering causes yellowing and root rot, while underwatering causes wilting and browning.',
  ],
  'drought stress wilting': [
    'Drought stress shows as wilting, leaf curling, browning edges, and stunted growth. Plants close stomata to conserve water, reducing photosynthesis.',
    'Prevent drought stress with consistent watering, mulching to retain moisture, and selecting drought-tolerant varieties. Apply 2-3 inches of organic mulch around plants.',
  ],
  'overwatering yellow leaves root rot': [
    'Overwatering symptoms include yellowing leaves, soft stems, fungal growth, and foul odor from root rot. Roots need oxygen which excess water excludes.',
    'Fix overwatering by improving drainage, reducing watering frequency, ensuring proper pot drainage, and using well-draining soil. Allow soil to dry between waterings.',
  ],
  
  // Fertilizers
  'fertilizer npk nitrogen phosphorus potassium': [
    'NPK fertilizers contain Nitrogen (N) for leaf growth, Phosphorus (P) for roots and flowers, and Potassium (K) for overall health and disease resistance.',
    'Apply balanced 10-10-10 fertilizer for general use. Adjust ratios based on needs: high N for leafy growth, high P for flowering/fruiting, high K for disease resistance. Follow soil test recommendations.',
  ],
  'organic fertilizer compost manure': [
    'Organic fertilizers include compost, manure, bone meal, fish emulsion, and seaweed. They improve soil structure and provide slow-release nutrients.',
    'Apply compost 2-4 inches thick as mulch or mix into soil. Use well-aged manure to avoid burning plants. Organic fertilizers release nutrients slowly and improve soil biology.',
  ],
  'micronutrient deficiency iron zinc': [
    'Micronutrients (iron, zinc, manganese, boron, copper, molybdenum) are needed in small amounts but are essential. Deficiencies show as yellowing, stunted growth, or leaf distortion.',
    'Correct micronutrient deficiencies with foliar sprays or soil amendments. Iron deficiency causes yellowing between leaf veins. Maintain proper soil pH (6.0-7.0) for nutrient availability.',
  ],
  
  // General plant care
  'pruning trimming cutting': [
    'Pruning removes dead, diseased, or crossing branches to improve air circulation, light penetration, and plant shape. Timing depends on plant type.',
    'Prune fruit trees in late winter when dormant. Remove diseased material immediately. Make clean cuts at 45-degree angles. Sterilize tools between cuts to prevent disease spread.',
  ],
  'pest control insect aphid': [
    'Integrated Pest Management (IPM) combines cultural, biological, and chemical controls. Monitor regularly, identify pests accurately, and use least-toxic methods first.',
    'Control aphids with strong water sprays, insecticidal soap, neem oil, or beneficial insects like ladybugs. For severe infestations, use appropriate insecticides following label instructions.',
  ],
  'soil pH testing amendment': [
    'Soil pH affects nutrient availability. Most plants prefer 6.0-7.0 pH. Test soil every 2-3 years using a soil test kit or laboratory analysis.',
    'Lower pH with sulfur or aluminum sulfate. Raise pH with lime (calcium carbonate). Apply amendments based on soil test recommendations. Adjust gradually over several months.',
  ],
  'mulch mulching organic': [
    'Mulch conserves moisture, suppresses weeds, regulates soil temperature, and adds organic matter. Apply 2-4 inches of organic mulch (wood chips, straw, leaves).',
    'Keep mulch 2-3 inches away from plant stems to prevent rot. Refresh annually as it decomposes. Organic mulches improve soil as they break down.',
  ],
  
  // Crop rotation
  'crop rotation planting schedule': [
    'Crop rotation prevents disease buildup, reduces pests, and improves soil health. Rotate plant families every 3-4 years.',
    'Follow heavy feeders (tomatoes, corn) with legumes (beans, peas) that fix nitrogen, then light feeders (carrots, onions). Avoid planting same family in same spot consecutively.',
  ],
  
  // Seasonal care
  'winter protection frost': [
    'Protect plants from frost with row covers, mulch, or temporary structures. Water well before freezing as moist soil retains heat better.',
    'Move container plants indoors or to sheltered locations. Apply 4-6 inches of mulch around perennials. Prune dead material in early spring, not fall.',
  ],
  'summer heat stress': [
    'Heat stress causes wilting, leaf scorch, blossom drop, and reduced fruit set. Plants need more water and may need shade during extreme heat.',
    'Provide afternoon shade with shade cloth (30-50%). Water deeply in early morning. Mulch heavily to keep roots cool. Avoid fertilizing during extreme heat.',
  ],
  
  // Greenhouse
  'greenhouse growing indoor': [
    'Greenhouses extend growing seasons and protect from pests and weather. Control temperature, humidity, and ventilation for optimal growth.',
    'Maintain 65-75°F daytime, 60-65°F nighttime temperatures. Ensure good air circulation with fans. Monitor humidity (50-70%). Provide supplemental lighting if needed.',
  ],
  
  // Hydroponics
  'hydroponic nutrient solution': [
    'Hydroponics grows plants without soil using nutrient solutions. Systems include deep water culture, NFT, ebb and flow, and drip systems.',
    'Monitor pH (5.5-6.5) and EC (electrical conductivity) daily. Change nutrient solution every 1-2 weeks. Ensure dissolved oxygen in water. Use complete hydroponic fertilizers.',
  ],
};

export function generateChatResponse(userMessage: string): string {
  const lowercaseMessage = userMessage.toLowerCase();
  
  // Check for greetings
  if (/^(hi|hello|hey|greetings)/.test(lowercaseMessage)) {
    return "Hello! I'm your PlantCare AI Assistant. I can help you with plant diseases, watering schedules, fertilizers, pest control, and general agricultural practices. What would you like to know?";
  }
  
  // Check for thanks
  if (/thank|thanks|appreciate/.test(lowercaseMessage)) {
    return "You're welcome! I'm here to help with any plant care questions you have. Feel free to ask anything about diseases, watering, fertilizers, or agricultural practices!";
  }
  
  // Search knowledge base
  let bestMatch: string[] | null = null;
  let highestScore = 0;
  
  for (const [keywords, responses] of Object.entries(knowledgeBase)) {
    const keywordList = keywords.split(' ');
    const score = keywordList.filter(keyword => 
      lowercaseMessage.includes(keyword)
    ).length;
    
    if (score > highestScore) {
      highestScore = score;
      bestMatch = responses;
    }
  }
  
  if (bestMatch && highestScore >= 1) {
    return bestMatch.join('\n\n');
  }
  
  // Check for specific question patterns
  if (/how (to|do|can)/.test(lowercaseMessage)) {
    if (/treat|cure|fix/.test(lowercaseMessage)) {
      return "Treatment depends on the specific disease or problem. For fungal diseases, use appropriate fungicides and improve air circulation. For bacterial diseases, use copper bactericides and practice sanitation. For nutrient deficiencies, adjust fertilization. Can you specify which disease or problem you're dealing with?";
    }
    if (/prevent/.test(lowercaseMessage)) {
      return "Disease prevention includes: 1) Use disease-resistant varieties, 2) Practice crop rotation, 3) Ensure proper spacing for air circulation, 4) Water at soil level in morning, 5) Remove infected plant material promptly, 6) Sanitize tools regularly, 7) Maintain plant health with proper nutrition. What specific disease are you trying to prevent?";
    }
  }
  
  if (/when (to|should)/.test(lowercaseMessage)) {
    if (/water/.test(lowercaseMessage)) {
      return "Water plants in early morning (6-10 AM) when possible. This allows foliage to dry during the day, reducing disease risk. Water when the top 2-3 inches of soil are dry. Frequency depends on weather, soil type, and plant needs - typically 1-2 inches per week for most vegetables.";
    }
    if (/fertilize/.test(lowercaseMessage)) {
      return "Fertilize based on plant growth stage: 1) At planting with starter fertilizer, 2) During active growth every 2-4 weeks, 3) Reduce before dormancy. Avoid fertilizing stressed plants or during extreme heat. Always follow soil test recommendations for best results.";
    }
    if (/prune/.test(lowercaseMessage)) {
      return "Pruning timing varies by plant type: Fruit trees in late winter when dormant, flowering shrubs after bloom, evergreens in late winter/early spring. Remove dead, diseased, or damaged material anytime. Avoid heavy pruning during active growth or before winter.";
    }
  }
  
  // Disease-specific questions
  if (/symptom|sign|look like/.test(lowercaseMessage)) {
    return "Common disease symptoms include:\n• Leaf spots or lesions (fungal/bacterial)\n• Yellowing or browning (nutrient deficiency, water stress, disease)\n• Wilting (water stress, root disease, vascular wilt)\n• Powdery coating (powdery mildew)\n• Fruit rot or discoloration\n• Stunted growth\n\nFor accurate diagnosis, upload a leaf image to our Analysis page for AI-powered detection!";
  }
  
  // Default response
  return "I can help you with:\n• Plant disease identification and treatment\n• Watering schedules and irrigation\n• Fertilizer recommendations (NPK, organic, micronutrients)\n• Pest control strategies\n• Soil management and pH\n• Crop rotation planning\n• Seasonal care (winter, summer)\n• Greenhouse and hydroponic growing\n\nPlease ask a specific question or use our Analysis page to upload a leaf image for disease detection!";
}

// Generate contextual follow-up questions
export function generateFollowUpQuestions(context: string): string[] {
  const lowercaseContext = context.toLowerCase();
  
  if (lowercaseContext.includes('blight')) {
    return [
      'How can I prevent blight from spreading?',
      'What are the best fungicides for blight?',
      'Should I remove infected plants completely?',
    ];
  }
  
  if (lowercaseContext.includes('water')) {
    return [
      'How much water do tomatoes need?',
      'What is the best irrigation method?',
      'How can I tell if I\'m overwatering?',
    ];
  }
  
  if (lowercaseContext.includes('fertilizer')) {
    return [
      'What is the difference between NPK ratios?',
      'How often should I fertilize vegetables?',
      'Can I use too much fertilizer?',
    ];
  }
  
  if (lowercaseContext.includes('pest')) {
    return [
      'What are organic pest control methods?',
      'How do I identify common garden pests?',
      'When should I use pesticides?',
    ];
  }
  
  return [
    'How do I identify plant diseases?',
    'What are the most common plant problems?',
    'How can I improve my soil quality?',
  ];
}
