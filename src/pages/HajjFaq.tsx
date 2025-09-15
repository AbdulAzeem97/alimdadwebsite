import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, ChevronDown, ChevronUp, HelpCircle, Star, Users, Shield, Clock } from "lucide-react";
import kaabaImage from "@/assets/kaaba-hajj.jpg";

const HajjFaq = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqCategories = [
    {
      title: "General Hajj Information",
      icon: HelpCircle,
      questions: [
        {
          question: "Why are the rituals of Hajj important?",
          answer: "The rituals of Hajj are important as they make pilgrims enter a state of spiritual purity referred to as 'ihram' which aims to get rid of symbols of materialism. The pilgrim gives up worldly pleasures so as to focus on their inner self instead of their outward appearance. The rituals test pilgrims' patience as well as tolerance."
        },
        {
          question: "What is the most important ritual in Hajj?",
          answer: "The most important ritual in Hajj is standing at Arafat on the 9th day of Dhul-Hijjah. This is considered the pinnacle of Hajj, and without it, Hajj is not complete. The Prophet Muhammad (PBUH) said, 'Hajj is Arafat.'"
        },
        {
          question: "What is Hajj when and how it is performed?",
          answer: "Hajj is the annual Islamic pilgrimage to Mecca, Saudi Arabia, performed during the Islamic month of Dhul-Hijjah. It is one of the Five Pillars of Islam and is obligatory for all Muslims who are physically and financially able to perform it at least once in their lifetime."
        },
        {
          question: "What are the minimum days needed for Hajj?",
          answer: "The minimum days needed for Hajj is typically 5-7 days, including the days of Mina, Arafat, Muzdalifah, and the days of Tashreeq. However, most comprehensive Hajj packages include 15-45 days to allow for proper preparation, Umrah, and sightseeing."
        },
        {
          question: "Do women need Mehram for Hajj?",
          answer: "Yes, according to Islamic law, women are required to have a Mahram (a male relative whom they cannot marry) accompany them during Hajj. This is a mandatory requirement for women's safety and religious compliance."
        }
      ]
    },
    {
      title: "Hajj Rituals & Locations",
      icon: Star,
      questions: [
        {
          question: "What is Mina and why it's important to visit and stay in MINA?",
          answer: "Mina is a valley located about 5 kilometers from Mecca. It's where pilgrims stay during the days of Hajj and perform the ritual of stoning the devil (Ramy al-Jamarat). It's important because it's part of the mandatory Hajj rituals and provides accommodation for millions of pilgrims."
        },
        {
          question: "Where is Muzdalifah in Saudi Arabia?",
          answer: "Muzdalifah is located between Mina and Arafat, about 9 kilometers from Mecca. It's where pilgrims spend the night after leaving Arafat and collect pebbles for the stoning ritual at Mina."
        },
        {
          question: "Why going to Muzdalifah is important?",
          answer: "Muzdalifah is important because it's a mandatory stop during Hajj. Pilgrims must spend the night there after leaving Arafat, and it's where they collect pebbles for the stoning ritual. It's also a place of spiritual reflection and preparation for the remaining Hajj rituals."
        },
        {
          question: "Why Muslims go to Arafat? Which day during Hajj?",
          answer: "Muslims go to Arafat on the 9th day of Dhul-Hijjah, which is the most important day of Hajj. It's where the Prophet Muhammad (PBUH) delivered his farewell sermon. Standing at Arafat is the pinnacle of Hajj and is obligatory for all pilgrims."
        },
        {
          question: "How many stones do you throw at Jamarat?",
          answer: "During the stoning ritual at Jamarat, pilgrims throw 7 pebbles at each of the three pillars (Jamarat al-Ula, Jamarat al-Wusta, and Jamarat al-Aqaba) on the 10th, 11th, and 12th days of Dhul-Hijjah, totaling 21 pebbles each day."
        }
      ]
    },
    {
      title: "Prayers & Duas",
      icon: Crown,
      questions: [
        {
          question: "What DUAS to read during Tawaf?",
          answer: "During Tawaf, pilgrims can recite various duas including the Talbiyah, specific duas for each round, and general supplications. It's recommended to recite 'Subhan Allah, Alhamdulillah, La ilaha illa Allah, Allahu Akbar' and personal prayers during the circumambulation."
        },
        {
          question: "What do you do in Safa and Marwa?",
          answer: "Safa and Marwa are two hills located near the Kaaba. Pilgrims perform Sa'i, which involves walking back and forth between these two hills seven times, commemorating Hajar's search for water for her son Ismail. This ritual is performed after Tawaf."
        },
        {
          question: "Are there any Duas to be recited for Safa and Marwa?",
          answer: "Yes, there are specific duas to recite at Safa and Marwa. At Safa, pilgrims should face the Kaaba and recite 'Inna as-Safa wa al-Marwa min sha'a'ir Allah' and then make personal supplications. The same is repeated at Marwa."
        }
      ]
    },
    {
      title: "Al IMDAD Hajj Packages",
      icon: Users,
      questions: [
        {
          question: "What is the price of the Private Hajj Package 2026 from Pakistan?",
          answer: "Our Hajj packages for 2026 start from PKR 450,000 for Standard packages, PKR 650,000 for Deluxe packages, and PKR 850,000 for Premium packages. Prices include visa processing, flights, accommodation, meals, and all necessary services."
        },
        {
          question: "For how many years has AL IMDAD TRAVELS been involved in the Hajj and Umrah business?",
          answer: "AL IMDAD TRAVELS has been serving pilgrims for over 20 years, providing comprehensive Hajj and Umrah services with thousands of satisfied customers and government authorization."
        },
        {
          question: "What is the difference between traveling to Medina before or after the Hajj pilgrimage?",
          answer: "Traveling to Medina before Hajj allows pilgrims to visit the Prophet's Mosque and other historical sites in a relaxed manner. After Hajj, it provides spiritual closure and additional blessings. Both options are available in our packages."
        }
      ]
    },
    {
      title: "Accommodation & Facilities",
      icon: Shield,
      questions: [
        {
          question: "How far is the Azizia Area from the Haram (the Grand Mosque in Makkah)?",
          answer: "The Azizia Area is approximately 3-5 kilometers from the Haram, making it a convenient location for pilgrims. It's well-connected with transportation services and provides easy access to the Grand Mosque."
        },
        {
          question: "What are the advantages of choosing to stay in Azizia during Hajj?",
          answer: "Staying in Azizia offers several advantages including proximity to the Haram, better accommodation options, easier access to transportation, and a more comfortable environment for pilgrims during their stay in Mecca."
        },
        {
          question: "What are the arrangements in Arafat?",
          answer: "In Arafat, we provide comfortable tent accommodations with proper facilities including air conditioning, restroom facilities, and food services. Our experienced team ensures all pilgrims have a comfortable and spiritually fulfilling experience."
        },
        {
          question: "What is Muzdalifah and what are the arrangements there?",
          answer: "Muzdalifah is where pilgrims spend the night after leaving Arafat. We provide basic accommodation facilities and ensure pilgrims have a safe and comfortable stay while collecting pebbles for the stoning ritual."
        }
      ]
    },
    {
      title: "Practical Information",
      icon: Clock,
      questions: [
        {
          question: "Where will be our passports?",
          answer: "For security and safety reasons, passports are typically kept by the group leader or tour operator during the Hajj journey. They are returned to pilgrims at the end of the journey or when needed for specific procedures."
        },
        {
          question: "What are the types of Qurbani? Is Qurbani included?",
          answer: "Qurbani (sacrifice) is an important part of Hajj. We offer different types of Qurbani services including sheep, goat, and cow sacrifices. Qurbani services are included in our premium packages and available as an add-on for other packages."
        },
        {
          question: "When should Tawaf-e-Ziarat and Tawaf-e-Wida be performed?",
          answer: "Tawaf-e-Ziarat (Farewell Tawaf) should be performed after completing all Hajj rituals, typically on the 12th or 13th day of Dhul-Hijjah. Tawaf-e-Wida is the final Tawaf before leaving Mecca and is performed just before departure."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6">
            <Badge className="bg-primary text-primary-foreground px-6 py-2 text-lg">
              <Crown className="w-5 h-5 mr-2" />
              Hajj 2026 Registration Open
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900">
              Hajj <span className="text-primary">FAQ's</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to all your Hajj-related questions. Be the first to register for Hajj 2026 
              and secure your spot on this sacred journey with AL IMDAD TRAVELS.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {faqCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <Card key={categoryIndex} className="overflow-hidden">
                  <div className="bg-gradient-to-r from-primary to-primary/80 p-6">
                    <div className="flex items-center space-x-3">
                      <IconComponent className="w-8 h-8 text-white" />
                      <h2 className="text-2xl font-bold text-white">{category.title}</h2>
                    </div>
                  </div>
                  
                  <CardContent className="p-0">
                    <div className="space-y-0">
                      {category.questions.map((faq, faqIndex) => {
                        const globalIndex = categoryIndex * 100 + faqIndex;
                        const isOpen = openItems.includes(globalIndex);
                        
                        return (
                          <div key={faqIndex} className="border-b border-gray-200 last:border-b-0">
                            <button
                              className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                              onClick={() => toggleItem(globalIndex)}
                            >
                              <span className="font-semibold text-gray-900 pr-4">
                                {faq.question}
                              </span>
                              {isOpen ? (
                                <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
                              )}
                            </button>
                            
                            {isOpen && (
                              <div className="px-6 pb-4">
                                <p className="text-gray-600 leading-relaxed">
                                  {faq.answer}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Ready to Begin Your Hajj Journey?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Register now for Hajj 2026 and secure your spot on this sacred journey with AL IMDAD TRAVELS.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
                <Crown className="w-5 h-5 mr-2" />
                Register for Hajj 2026
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
                <Users className="w-5 h-5 mr-2" />
                View Hajj Packages
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default HajjFaq;
