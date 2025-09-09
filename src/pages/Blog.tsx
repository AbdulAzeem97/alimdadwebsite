    import Header from "@/components/Header";
    import Footer from "@/components/Footer";
    import ChatBot from "@/components/ChatBot";
    import { Button } from "@/components/ui/button";
    import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
    import { Badge } from "@/components/ui/badge";
    import { Input } from "@/components/ui/input";
    import { 
    Calendar, 
    Clock, 
    User, 
    Search, 
    BookOpen, 
    Plane, 
    MapPin, 
    Star, 
    Heart,
    Eye,
    MessageCircle,
    ArrowRight,
    Filter,
    Tag
    } from "lucide-react";
    import { useState } from "react";

    const Blog = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = [
        "All",
        "Hajj & Umrah",
        "Travel Tips",
        "Destinations",
        "Student Visa",
        "Flight Deals"
    ];

    const blogPosts = [
        {
        id: 1,
        title: "Ultimate Guide to Hajj 2025: Everything You Need to Know",
        excerpt: "Complete preparation guide for Hajj pilgrimage including documentation, health requirements, and spiritual preparation tips.",
        content: "Performing Hajj is one of the five pillars of Islam and a deeply spiritual journey. This comprehensive guide covers everything from visa requirements to spiritual preparation...",
        category: "Hajj & Umrah",
        author: "Muhammad Ali Bukhari",
        publishDate: "2025-01-15",
        readTime: "8 min read",
        image: "/api/placeholder/600/300",
        views: 2450,
        comments: 32,
        featured: true
        },
        {
        id: 2,
        title: "Top 10 Must-Visit Destinations in Malaysia 2025",
        excerpt: "Discover the most beautiful and culturally rich destinations Malaysia has to offer, from bustling cities to pristine beaches.",
        content: "Malaysia offers an incredible diversity of experiences, from the modern skyline of Kuala Lumpur to the historic streets of Malacca...",
        category: "Destinations",
        author: "Ahmed Hassan",
        publishDate: "2025-01-10",
        readTime: "6 min read",
        image: "/api/placeholder/600/300",
        views: 1890,
        comments: 24,
        featured: true
        },
        {
        id: 3,
        title: "Student Visa Guide: Study in Canada 2025",
        excerpt: "Step-by-step guide to obtaining a Canadian student visa, including requirements, documentation, and interview tips.",
        content: "Canada remains one of the top destinations for international students. This guide will walk you through the entire visa application process...",
        category: "Student Visa",
        author: "Fatima Khan",
        publishDate: "2025-01-08",
        readTime: "10 min read",
        image: "/api/placeholder/600/300",
        views: 3200,
        comments: 45,
        featured: false
        },
        {
        id: 4,
        title: "How to Find the Best Flight Deals: Insider Secrets",
        excerpt: "Learn the professional tricks and tools we use to find the cheapest flights for our customers.",
        content: "After 15 years in the travel industry, we've learned the ins and outs of finding the best flight deals. Here are our top secrets...",
        category: "Flight Deals",
        author: "Sarah Ahmed",
        publishDate: "2025-01-05",
        readTime: "5 min read",
        image: "/api/placeholder/600/300",
        views: 1650,
        comments: 18,
        featured: false
        },
        {
        id: 5,
        title: "Umrah in Ramadan: A Spiritual Journey Like No Other",
        excerpt: "Experience the blessed month of Ramadan in the holy cities of Makkah and Madinah with our special Umrah packages.",
        content: "Performing Umrah during the holy month of Ramadan is a uniquely blessed experience. The atmosphere in the Holy Mosque is electric...",
        category: "Hajj & Umrah",
        author: "Muhammad Ali Bukhari",
        publishDate: "2025-01-03",
        readTime: "7 min read",
        image: "/api/placeholder/600/300",
        views: 2100,
        comments: 28,
        featured: false
        },
        {
        id: 6,
        title: "Travel Safety Tips: Staying Safe While Exploring",
        excerpt: "Essential safety guidelines for international travelers to ensure a worry-free journey.",
        content: "Travel safety should always be your top priority. Here are our expert recommendations for staying safe while exploring new destinations...",
        category: "Travel Tips",
        author: "Ahmed Hassan",
        publishDate: "2025-01-01",
        readTime: "6 min read",
        image: "/api/placeholder/600/300",
        views: 1420,
        comments: 15,
        featured: false
        }
    ];

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const featuredPosts = blogPosts.filter(post => post.featured);
    const regularPosts = filteredPosts.filter(post => !post.featured);

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
        <Header />
        
        {/* Hero Section - Optimized for Viewport */}
        <section className="relative py-16 md:py-20 bg-gradient-to-br from-primary via-primary-glow to-accent overflow-hidden">
            <div className="absolute inset-0 islamic-pattern opacity-10"></div>
            <div className="container mx-auto px-4 relative z-10">
            <div className="text-center text-white space-y-8">
                <Badge className="bg-white/20 text-white px-6 py-2 text-lg backdrop-blur">
                <BookOpen className="w-5 h-5 mr-2" />
                TRAVEL BLOG
                </Badge>
                <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                <span className="text-white">TRAVEL</span>
                <br />
                <span className="bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
                    STORIES
                </span>
                </h1>
                <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto">
                Discover travel insights, tips, and inspiring stories from our 15+ years 
                of experience in the travel industry.
                </p>
            </div>
            </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-12 bg-background border-b">
            <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                {/* Search Bar */}
                <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 py-3"
                />
                </div>
                
                {/* Category Filter */}
                <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                    <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="transition-all"
                    >
                    <Filter className="w-4 h-4 mr-2" />
                    {category}
                    </Button>
                ))}
                </div>
            </div>
            </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
            <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center space-y-4 mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
                    Featured <span className="text-primary">Articles</span>
                </h2>
                <p className="text-xl text-muted-foreground">
                    Our most popular and insightful travel content
                </p>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-8">
                {featuredPosts.map((post) => (
                    <Card key={post.id} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    <div className="relative">
                        <div className="h-48 bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center">
                        <Plane className="w-16 h-16 text-primary/50" />
                        </div>
                        <Badge className="absolute top-4 left-4 bg-primary text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Featured
                        </Badge>
                    </div>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline" className="text-xs">
                            <Tag className="w-3 h-3 mr-1" />
                            {post.category}
                        </Badge>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {post.readTime}
                        </span>
                        </div>
                        
                        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                        </h3>
                        
                        <p className="text-muted-foreground mb-4 line-clamp-3">
                        {post.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                            <span>•</span>
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                        </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span className="flex items-center">
                            <Eye className="w-4 h-4 mr-1" />
                            {post.views.toLocaleString()}
                            </span>
                            <span className="flex items-center">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {post.comments}
                            </span>
                        </div>
                        
                        <Button variant="ghost" size="sm" className="group-hover:text-primary">
                            Read More
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>
            </div>
            </section>
        )}

        {/* Regular Posts */}
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
                Latest <span className="text-primary">Articles</span>
                </h2>
                <p className="text-xl text-muted-foreground">
                Stay updated with our latest travel insights and tips
                </p>
            </div>
            
            {regularPosts.length === 0 ? (
                <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularPosts.map((post) => (
                    <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="h-48 bg-gradient-to-r from-primary/10 to-accent/10 flex items-center justify-center">
                        <MapPin className="w-12 h-12 text-primary/50" />
                    </div>
                    
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline" className="text-xs">
                            <Tag className="w-3 h-3 mr-1" />
                            {post.category}
                        </Badge>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {post.readTime}
                        </span>
                        </div>
                        
                        <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                        </h3>
                        
                        <p className="text-muted-foreground mb-4 line-clamp-3 text-sm">
                        {post.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <User className="w-3 h-3" />
                            <span className="truncate">{post.author}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                            {new Date(post.publishDate).toLocaleDateString()}
                        </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                            <span className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {post.views.toLocaleString()}
                            </span>
                            <span className="flex items-center">
                            <MessageCircle className="w-3 h-3 mr-1" />
                            {post.comments}
                            </span>
                        </div>
                        
                        <Button variant="ghost" size="sm" className="group-hover:text-primary text-xs">
                            Read More
                            <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>
            )}
            </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-primary-glow to-accent">
            <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
                <h2 className="text-4xl lg:text-5xl font-bold text-white">
                Stay Updated with Our Latest <span className="text-accent">Travel Insights</span>
                </h2>
                <p className="text-xl text-white/90">
                Subscribe to our newsletter and never miss out on travel tips, exclusive deals, 
                and inspiring travel stories.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input 
                    placeholder="Enter your email address"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 backdrop-blur"
                />
                <Button variant="secondary" className="whitespace-nowrap">
                    <Heart className="w-4 h-4 mr-2" />
                    Subscribe
                </Button>
                </div>
                
                <p className="text-sm text-white/70">
                Join over 5,000+ travel enthusiasts who trust AL IMDAD TRAVELS for their journey inspiration.
                </p>
            </div>
            </div>
        </section>

        <Footer />
        <ChatBot />
        </div>
    );
    };

    export default Blog;