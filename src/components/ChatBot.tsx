import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Assalamu Alaikum! Welcome to AL IMDAD TRAVELS. I'm here to help you with Hajj, Umrah, flight bookings, and all travel-related questions. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const { toast } = useToast();

  const quickReplies = [
    "Hajj 2025 packages",
    "Umrah packages",
    "Flight booking",
    "Student visa",
    "Office location",
    "Contact information"
  ];

  const botResponses: { [key: string]: string } = {
    "hajj": "🕋 Our Hajj 2025 packages include:\n\n• Economy Package: $3,500\n• Standard Package: $4,500\n• Premium Package: $6,500\n• VIP Package: $8,500\n\nAll packages include:\n✅ Accommodation in Makkah & Madinah\n✅ Meals (3 times daily)\n✅ Transportation\n✅ Expert guidance\n✅ Visa processing\n✅ Medical assistance\n\nWould you like detailed information about any specific package?",
    
    "umrah": "🌙 Our Umrah packages start from $1,200 for 7 days including 4-star accommodation. We offer flexible durations:\n\n• 7 Days: $1,200\n• 10 Days: $1,500\n• 14 Days: $2,000\n• 21 Days: $2,800\n\nAll packages include:\n✅ Visa processing\n✅ Return flights\n✅ Hotel accommodation\n✅ Transportation\n✅ Ziyarah tours\n✅ 24/7 support\n\nWhen would you like to travel?",
    
    "flight": "✈️ We offer the best flight deals for domestic and international destinations. We work with all major airlines including:\n\n• PIA (Pakistan International Airlines)\n• Emirates\n• Qatar Airways\n• Turkish Airlines\n• Saudi Airlines\n• Etihad Airways\n\nWe provide:\n✅ Best price guarantee\n✅ Flexible booking options\n✅ 24/7 customer support\n✅ Group booking discounts\n\nWhere would you like to travel?",
    
    "visa": "🎓 We provide complete student visa assistance for:\n\n• United Kingdom\n• United States\n• Canada\n• Australia\n• Germany\n• Ireland\n• New Zealand\n\nOur services include:\n✅ Document preparation\n✅ Application submission\n✅ Interview preparation\n✅ Success rate: 95%\n✅ Post-arrival support\n\nWhich country are you interested in?",
    
    "malaysia": "🌴 Our Malaysia tour packages include:\n\n• Kuala Lumpur (3 days)\n• Penang (2 days)\n• Langkawi (2 days)\n\nPackage starts from $800 for 5 days including:\n✅ Return flights\n✅ Hotel accommodation\n✅ Daily breakfast\n✅ Airport transfers\n✅ Guided tours\n✅ Visa assistance\n\nWe also offer combined Malaysia-Singapore packages. Would you like a detailed itinerary?",
    
    "singapore": "🏙️ Singapore packages include:\n\n• Marina Bay Sands\n• Sentosa Island\n• Universal Studios\n• Gardens by the Bay\n• Singapore Zoo\n\n4 days starting from $900 including:\n✅ Return flights\n✅ 4-star hotel\n✅ Daily breakfast\n✅ Airport transfers\n✅ Guided tours\n✅ Visa assistance\n\nPerfect for families and couples. Would you like to know more?",
    
    "thailand": "🏝️ Thailand packages cover:\n\n• Bangkok (3 days)\n• Phuket (3 days)\n• Pattaya (1 day)\n\n7 days starting from $700 including:\n✅ Return flights\n✅ Hotel accommodation\n✅ Daily breakfast\n✅ Airport transfers\n✅ Guided tours\n✅ Visa assistance\n\nGreat for beach lovers and cultural enthusiasts. Interested in Thailand tours?",
    
    "contact": "📞 Contact Information:\n\n📱 Phone: +92 333 0221141\n📱 WhatsApp: +92 333 0221141\n📧 Email: info@alimdadtravels.com\n📍 Address: Karachi, Pakistan\n🕒 Office Hours: 9 AM - 6 PM (Mon-Sat)\n\nWe're also available on WhatsApp for quick queries!",
    
    "location": "📍 Office Location:\n\nAL IMDAD TRAVELS\nKarachi, Pakistan\n\n📱 Phone: +92 333 0221141\n📱 WhatsApp: +92 333 0221141\n📧 Email: info@alimdadtravels.com\n🕒 Office Hours: 9 AM - 6 PM (Mon-Sat)\n\nWe're located in Karachi and serve customers nationwide. You can also contact us via WhatsApp for immediate assistance!",
    
    "office": "🏢 Office Information:\n\nAL IMDAD TRAVELS\nKarachi, Pakistan\n\n📱 Phone: +92 333 0221141\n📱 WhatsApp: +92 333 0221141\n📧 Email: info@alimdadtravels.com\n🕒 Office Hours: 9 AM - 6 PM (Mon-Sat)\n\nWe're located in Karachi and provide services to customers across Pakistan. Feel free to visit our office or contact us via phone/WhatsApp!",
    
    "price": "💰 Our competitive pricing:\n\n🕋 Hajj Packages:\n• Economy: $3,500\n• Standard: $4,500\n• Premium: $6,500\n• VIP: $8,500\n\n🌙 Umrah Packages:\n• 7 Days: $1,200\n• 10 Days: $1,500\n• 14 Days: $2,000\n• 21 Days: $2,800\n\n✈️ Tour Packages:\n• Malaysia: $800\n• Singapore: $900\n• Thailand: $700\n\nAll prices include taxes and fees. Would you like a detailed quote?",
    
    "registration": "📝 Hajj 2025 Registration Steps:\n\nStep 1: Visit alimdadtravels.com\nStep 2: Click on 'Hajj 2025' section\nStep 3: Choose your preferred package\nStep 4: Fill in your details\nStep 5: Submit required documents\nStep 6: Make initial payment\nStep 7: Receive confirmation\n\n📱 For immediate assistance:\nPhone: +92 333 0221141\nWhatsApp: +92 333 0221141\n\nWould you like to start your registration now?",
    
    "default": "I understand you're asking about our travel services. AL IMDAD TRAVELS specializes in:\n\n🕋 Hajj & Umrah packages\n✈️ Flight bookings\n🎓 Student visas\n🌴 Tour packages\n📞 Contact information\n💰 Pricing details\n\nCould you please be more specific about what you'd like to know? You can ask about:\n• Package details and pricing\n• Office location and contact info\n• Registration process\n• Visa requirements"
  };

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Hajj related queries
    if (message.includes('hajj') || message.includes('haj')) return botResponses.hajj;
    
    // Umrah related queries
    if (message.includes('umrah') || message.includes('umra')) return botResponses.umrah;
    
    // Flight related queries
    if (message.includes('flight') || message.includes('ticket') || message.includes('airline')) return botResponses.flight;
    
    // Visa related queries
    if (message.includes('visa') || message.includes('student') || message.includes('study')) return botResponses.visa;
    
    // Tour packages
    if (message.includes('malaysia')) return botResponses.malaysia;
    if (message.includes('singapore')) return botResponses.singapore;
    if (message.includes('thailand')) return botResponses.thailand;
    
    // Contact and location queries
    if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('whatsapp')) return botResponses.contact;
    if (message.includes('location') || message.includes('where') || message.includes('address')) return botResponses.location;
    if (message.includes('office')) return botResponses.office;
    
    // Pricing queries
    if (message.includes('price') || message.includes('cost') || message.includes('rate') || message.includes('fee')) return botResponses.price;
    
    // Registration queries
    if (message.includes('register') || message.includes('registration') || message.includes('apply') || message.includes('book')) return botResponses.registration;
    
    // Greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('salam') || message.includes('assalam')) {
      return "Wa alaikum assalam! Welcome to AL IMDAD TRAVELS. How can I help you today? You can ask me about:\n\n🕋 Hajj & Umrah packages\n✈️ Flight bookings\n🎓 Student visas\n🌴 Tour packages\n📞 Contact information\n💰 Pricing details";
    }
    
    return botResponses.default;
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot typing delay
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputMessage("");
  };

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply);
    sendMessage();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 pulse-glow"
          size="icon"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] z-40 animate-scale-in">
          <Card className="h-full shadow-2xl border-0">
            <CardHeader className="bg-gradient-to-r from-primary to-secondary text-white rounded-t-lg p-4">
              <CardTitle className="flex items-center space-x-2">
                <Bot className="w-5 h-5" />
                <span className="text-lg">AL IMDAD Assistant</span>
              </CardTitle>
              <p className="text-sm opacity-90">Ask me about Hajj, Umrah, flights & more!</p>
            </CardHeader>
            
            <CardContent className="p-0 h-full flex flex-col">
              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex space-x-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.sender === 'user' ? 'bg-primary' : 'bg-secondary'
                        }`}>
                          {message.sender === 'user' ? 
                            <User className="w-4 h-4 text-white" /> : 
                            <Bot className="w-4 h-4 text-white" />
                          }
                        </div>
                        <div className={`rounded-lg p-3 ${
                          message.sender === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          <p className="text-sm whitespace-pre-line">{message.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Quick Replies */}
              <div className="p-3 border-t bg-gray-50">
                <div className="flex flex-wrap gap-1 mb-3">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs bg-white border border-gray-200 hover:bg-primary hover:text-white px-2 py-1 rounded-full transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t bg-white rounded-b-lg">
                <div className="flex space-x-2">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button onClick={sendMessage} size="icon" variant="default">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default ChatBot;