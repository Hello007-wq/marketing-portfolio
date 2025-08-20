import React, { useState } from 'react';
import { Mail, Phone, MapPin, Zap, Award, Briefcase, User, Star, Code, Video, ExternalLink, ChevronRight, Play, Eye, TrendingUp, Users, Target, Palette, Camera, MessageSquare, BarChart3, Lightbulb, Sparkles, ArrowRight, Download, Moon, Sun, X, ChevronLeft } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "AI-Generated Social Media Campaign",
      category: "Social Media Marketing",
      description: "Complete social media campaign for upcoming business venture using AI tools for content creation and strategy optimization.",
      fullDescription: "Developed and executed a comprehensive social media strategy leveraging cutting-edge AI tools. Created over 50 unique pieces of content including graphics, videos, and copy across WhatsApp Business, TikTok, and Facebook. Implemented automated posting schedules and engagement strategies that resulted in significant audience growth and brand awareness.",
      tools: ["ChatGPT", "Midjourney", "InVideo", "Figma"],
      metrics: ["300% engagement increase", "50+ pieces of content", "3 platforms managed"],
      detailedMetrics: {
        "Content Created": "50+ unique pieces",
        "Engagement Rate": "300% increase from baseline",
        "Platforms": "WhatsApp Business, TikTok, Facebook",
        "Campaign Duration": "3 months ongoing",
        "Audience Growth": "200+ new followers",
        "Content Types": "Graphics, Videos, Copy, Stories"
      },
      challenges: "Creating consistent, high-quality content across multiple platforms while maintaining brand voice and maximizing engagement with limited resources.",
      solution: "Leveraged AI tools to streamline content creation process, developed content templates, and implemented automated scheduling to maintain consistent posting schedule.",
      results: "Achieved 300% increase in engagement, built strong brand presence across 3 platforms, and established automated workflow that saves 70% of time previously spent on content creation.",
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: true
    },
    {
      id: 2,
      title: "WhatsApp Business Channel Strategy",
      category: "Channel Management",
      description: "Developed and managed WhatsApp business channel with automated responses and engaging content strategy.",
      fullDescription: "Built a comprehensive WhatsApp Business presence from scratch, including channel setup, automated response systems, and daily content strategy. Created engaging broadcast messages and implemented customer service workflows.",
      tools: ["WhatsApp Business", "ChatGPT", "Canva"],
      metrics: ["200+ subscribers", "85% open rate", "Daily engagement"],
      detailedMetrics: {
        "Subscribers": "200+ active subscribers",
        "Open Rate": "85% average",
        "Response Time": "Under 2 minutes",
        "Daily Messages": "50+ interactions",
        "Customer Satisfaction": "95% positive feedback",
        "Automation Level": "70% automated responses"
      },
      challenges: "Building subscriber base from zero and maintaining high engagement rates while providing timely customer service.",
      solution: "Created valuable content calendar, implemented chatbot for common queries, and developed personal touch points for important interactions.",
      results: "Built engaged community of 200+ subscribers with industry-leading 85% open rates and established efficient customer communication channel.",
      image: "https://images.pexels.com/photos/1591062/pexels-photo-1591062.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 3,
      title: "TikTok Content Creation & Growth",
      category: "Video Marketing",
      description: "Created viral-ready content using AI tools and video editing software to build brand presence on TikTok.",
      fullDescription: "Developed TikTok content strategy focused on trending topics and brand storytelling. Created engaging short-form videos using AI-generated concepts and professional editing techniques.",
      tools: ["CapCut", "InShot", "Midjourney", "InVideo"],
      metrics: ["1000+ views average", "25% engagement rate", "Weekly posting"],
      detailedMetrics: {
        "Average Views": "1000+ per video",
        "Engagement Rate": "25% (industry avg: 5.3%)",
        "Posting Frequency": "3-4 videos per week",
        "Follower Growth": "150+ new followers monthly",
        "Video Completion Rate": "78%",
        "Shares": "50+ per video average"
      },
      challenges: "Creating content that stands out in TikTok's competitive algorithm while maintaining brand consistency and professional quality.",
      solution: "Analyzed trending hashtags and sounds, created content pillars, and used AI tools to generate creative concepts that align with brand values.",
      results: "Achieved above-industry engagement rates, built consistent posting schedule, and established recognizable brand presence on the platform.",
      image: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 4,
      title: "Facebook Page Brand Development",
      category: "Brand Strategy",
      description: "Built comprehensive Facebook presence with consistent branding, content calendar, and community engagement.",
      fullDescription: "Developed complete Facebook brand strategy including page optimization, visual identity implementation, and community building initiatives. Created content calendar and engagement strategies.",
      tools: ["Facebook Creator Studio", "Adobe Illustrator", "Figma"],
      metrics: ["500+ followers", "Daily posts", "Brand consistency"],
      detailedMetrics: {
        "Followers": "500+ organic followers",
        "Post Frequency": "Daily content",
        "Engagement Rate": "12% average",
        "Reach": "2000+ weekly reach",
        "Brand Recognition": "95% consistency score",
        "Community Growth": "50+ new followers weekly"
      },
      challenges: "Building organic following and maintaining consistent brand voice across all content types while maximizing organic reach.",
      solution: "Developed comprehensive brand guidelines, created content templates, and implemented community engagement strategies.",
      results: "Built strong organic following of 500+ engaged users with consistent daily posting and high brand recognition.",
      image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 5,
      title: "AI-Powered Content Automation",
      category: "Marketing Automation",
      description: "Implemented AI workflows to automate content creation, scheduling, and performance tracking across platforms.",
      fullDescription: "Built comprehensive automation system using AI tools to streamline content creation process. Developed workflows for content generation, editing, scheduling, and performance analysis.",
      tools: ["ChatGPT", "Gemini", "Zapier", "Buffer"],
      metrics: ["70% time saved", "Consistent posting", "Improved quality"],
      detailedMetrics: {
        "Time Savings": "70% reduction in manual work",
        "Content Quality": "40% improvement in engagement",
        "Posting Consistency": "100% on-schedule posts",
        "Workflow Efficiency": "5x faster content creation",
        "Error Reduction": "90% fewer posting mistakes",
        "Scalability": "3x more content output"
      },
      challenges: "Maintaining content quality and brand voice while automating the creation and posting process across multiple platforms.",
      solution: "Created AI prompts library, developed quality control checkpoints, and implemented automated scheduling with manual review options.",
      results: "Achieved 70% time savings while improving content quality and maintaining 100% posting consistency across all platforms.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 6,
      title: "Visual Brand Identity Design",
      category: "Graphic Design",
      description: "Created cohesive visual identity including logos, color schemes, and brand guidelines using AI-enhanced design process.",
      fullDescription: "Developed complete visual brand identity from concept to implementation. Used AI tools to generate initial concepts and refined them using professional design software.",
      tools: ["Adobe Illustrator", "Figma", "Midjourney", "Photoshop"],
      metrics: ["Complete brand kit", "5+ logo variations", "Style guide"],
      detailedMetrics: {
        "Brand Elements": "Complete visual identity system",
        "Logo Variations": "5+ versions for different uses",
        "Color Palette": "Primary + secondary color schemes",
        "Typography": "3-font hierarchy system",
        "Brand Guidelines": "20-page comprehensive guide",
        "Application": "Applied across all marketing materials"
      },
      challenges: "Creating memorable and versatile brand identity that works across digital and print media while reflecting company values.",
      solution: "Used AI for initial concept generation, conducted competitor analysis, and iteratively refined designs based on brand requirements.",
      results: "Delivered complete brand identity system with comprehensive guidelines that ensure consistent application across all touchpoints.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  const skills = [
    { name: 'AI Content Creation', level: 95, icon: Sparkles },
    { name: 'Social Media Management', level: 90, icon: Users },
    { name: 'Marketing Automation', level: 85, icon: Zap },
    { name: 'Graphic Design', level: 88, icon: Palette },
    { name: 'Video Editing', level: 92, icon: Video },
    { name: 'Brand Strategy', level: 80, icon: Target }
  ];

  const aiTools = [
    { name: 'ChatGPT', expertise: 'Expert', usage: 'Content strategy, copywriting, automation' },
    { name: 'Gemini', expertise: 'Expert', usage: 'Research, analysis, content optimization' },
    { name: 'Midjourney', expertise: 'Expert', usage: 'Visual content, brand imagery, social graphics' },
    { name: 'InVideo', expertise: 'Advanced', usage: 'Video content, promotional materials, tutorials' }
  ];

  const handleDownloadCV = () => {
    // Create a temporary link to download CV
    const link = document.createElement('a');
    link.href = '/cv-tinotenda-hove.pdf'; // You would need to add this file to public folder
    link.download = 'Tinotenda-Hove-Marketing-Assistant-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewProjects = () => {
    setActiveTab('projects');
  };

  const handleGetInTouch = () => {
    window.open('https://wa.me/263771629805?text=Hi%20Tinotenda,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20marketing%20opportunity.', '_blank');
  };

  const handleViewCampaignDetails = (project) => {
    setSelectedProject(project);
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
  };

  const themeClasses = darkMode 
    ? 'bg-gray-900 text-white' 
    : 'bg-gradient-to-br from-slate-50 to-blue-50 text-gray-800';

  const cardClasses = darkMode 
    ? 'bg-gray-800 border-gray-700' 
    : 'bg-white border-gray-200';

  const textClasses = darkMode 
    ? 'text-gray-300' 
    : 'text-gray-600';

  return (
    <div className={`min-h-screen ${themeClasses}`}>
      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`${cardClasses} rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto`}>
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold">{selectedProject.title}</h2>
                <button 
                  onClick={closeProjectDetails}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover rounded-xl"
                  />
                </div>
                <div>
                  <div className="mb-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {selectedProject.category}
                    </span>
                  </div>
                  <p className={`${textClasses} leading-relaxed mb-6`}>
                    {selectedProject.fullDescription}
                  </p>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Tools Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((tool) => (
                        <span key={tool} className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className={`${cardClasses} p-6 rounded-xl border`}>
                  <h4 className="font-semibold mb-4">Challenge</h4>
                  <p className={`${textClasses} text-sm`}>{selectedProject.challenges}</p>
                </div>
                <div className={`${cardClasses} p-6 rounded-xl border`}>
                  <h4 className="font-semibold mb-4">Solution</h4>
                  <p className={`${textClasses} text-sm`}>{selectedProject.solution}</p>
                </div>
                <div className={`${cardClasses} p-6 rounded-xl border`}>
                  <h4 className="font-semibold mb-4">Results</h4>
                  <p className={`${textClasses} text-sm`}>{selectedProject.results}</p>
                </div>
              </div>

              <div className={`${cardClasses} p-6 rounded-xl border`}>
                <h4 className="font-semibold mb-4">Detailed Metrics</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(selectedProject.detailedMetrics).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center">
                      <span className={`${textClasses} text-sm`}>{key}:</span>
                      <span className="font-semibold text-sm">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-8">
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <User className="w-16 h-16 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-5xl font-bold mb-3">Tinotenda Hove</h1>
                <p className="text-2xl text-blue-100 mb-6">AI-Powered Marketing Specialist & Content Creator</p>
                <div className="flex flex-wrap gap-6 text-lg">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5" />
                    <span>0771 629 805</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>hovetinotenda50@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Harare, Zimbabwe</span>
                  </div>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={handleDownloadCV}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Download CV</span>
            </button>
            <button 
              onClick={handleViewProjects}
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              View Projects
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm sticky top-0 z-10`}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills & Tools' },
              { id: 'experience', label: 'Experience' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : `border-transparent ${textClasses} hover:text-gray-800 dark:hover:text-gray-200`
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 py-12">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className={`${cardClasses} rounded-xl p-6 text-center shadow-lg`}>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold">300%</h3>
                <p className={textClasses}>Engagement Increase</p>
              </div>
              <div className={`${cardClasses} rounded-xl p-6 text-center shadow-lg`}>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold">100+</h3>
                <p className={textClasses}>Content Pieces Created</p>
              </div>
              <div className={`${cardClasses} rounded-xl p-6 text-center shadow-lg`}>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold">3</h3>
                <p className={textClasses}>Platforms Managed</p>
              </div>
              <div className={`${cardClasses} rounded-xl p-6 text-center shadow-lg`}>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold">70%</h3>
                <p className={textClasses}>Time Saved with AI</p>
              </div>
            </div>

            {/* About Section */}
            <div className={`${cardClasses} rounded-2xl p-8 shadow-lg`}>
              <h2 className="text-3xl font-bold mb-6">About Me</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <p className={`${textClasses} leading-relaxed mb-6`}>
                    I'm a tech-savvy marketing professional who specializes in leveraging AI tools to create 
                    compelling content and drive business growth. With hands-on experience managing multiple 
                    social media platforms and creating engaging campaigns, I bring a unique blend of technical 
                    expertise and creative marketing skills.
                  </p>
                  <p className={`${textClasses} leading-relaxed`}>
                    My passion lies in exploring how AI can revolutionize marketing processes, from automated 
                    content creation to data-driven strategy optimization. I'm excited about helping small 
                    businesses harness the power of technology to compete in today's digital landscape.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">What I Bring:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <span className={textClasses}>AI-powered content creation and automation</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <span className={textClasses}>Multi-platform social media management</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <span className={textClasses}>Technical background in software development</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <span className={textClasses}>Data-driven approach to marketing strategy</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Featured Project */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
              <div className="flex items-center space-x-3 mb-6">
                <Star className="w-8 h-8" />
                <h2 className="text-3xl font-bold">Featured Campaign</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-semibold mb-4">AI-Generated Social Media Campaign</h3>
                  <p className="text-blue-100 mb-6 leading-relaxed">
                    Comprehensive social media campaign leveraging ChatGPT for strategy, Midjourney for visuals, 
                    and InVideo for promotional content. Achieved 300% engagement increase across WhatsApp, 
                    TikTok, and Facebook platforms.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-6">
                    {["ChatGPT", "Midjourney", "InVideo", "CapCut"].map((tool) => (
                      <span key={tool} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button 
                    onClick={() => handleViewCampaignDetails(projects[0])}
                    className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-2"
                  >
                    <Eye className="w-5 h-5" />
                    <span>View Campaign Details</span>
                  </button>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Featured Campaign"
                    className="rounded-xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">My Projects</h2>
              <p className={`text-xl ${textClasses}`}>Real campaigns and results that demonstrate my AI-powered marketing expertise</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className={`${cardClasses} rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${project.featured ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                  <div className="relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className={`${textClasses} mb-4 leading-relaxed`}>{project.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Tools Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                          <span key={tool} className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-sm">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-2">Key Results:</h4>
                      <ul className="space-y-1">
                        {project.metrics.map((metric, index) => (
                          <li key={index} className={`flex items-center space-x-2 text-sm ${textClasses}`}>
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                            <span>{metric}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button 
                      onClick={() => handleViewCampaignDetails(project)}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>View Project Details</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Skills & Expertise</h2>
              <p className={`text-xl ${textClasses}`}>My technical skills and AI tool proficiency</p>
            </div>

            {/* Core Skills */}
            <div className={`${cardClasses} rounded-2xl p-8 shadow-lg`}>
              <h3 className="text-2xl font-bold mb-8">Core Marketing Skills</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skills.map((skill) => (
                  <div key={skill.name} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <skill.icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className="font-semibold">{skill.name}</span>
                      </div>
                      <span className="text-blue-600 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Tools */}
            <div className={`${cardClasses} rounded-2xl p-8 shadow-lg`}>
              <h3 className="text-2xl font-bold mb-8">AI Tools Mastery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aiTools.map((tool) => (
                  <div key={tool.name} className={`border ${darkMode ? 'border-gray-700' : 'border-gray-200'} rounded-xl p-6 hover:shadow-md transition-shadow`}>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-semibold">{tool.name}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        tool.expertise === 'Expert' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' 
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                      }`}>
                        {tool.expertise}
                      </span>
                    </div>
                    <p className={textClasses}>{tool.usage}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Stack */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${cardClasses} rounded-xl p-6 shadow-lg`}>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Design Tools</h3>
                <ul className={`space-y-2 ${textClasses}`}>
                  <li>• Adobe Photoshop</li>
                  <li>• Adobe Illustrator</li>
                  <li>• Figma</li>
                  <li>• Canva</li>
                </ul>
              </div>

              <div className={`${cardClasses} rounded-xl p-6 shadow-lg`}>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Video className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Video Editing</h3>
                <ul className={`space-y-2 ${textClasses}`}>
                  <li>• CapCut</li>
                  <li>• InShot</li>
                  <li>• InVideo</li>
                  <li>• Adobe Premiere</li>
                </ul>
              </div>

              <div className={`${cardClasses} rounded-xl p-6 shadow-lg`}>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Code className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Technical</h3>
                <ul className={`space-y-2 ${textClasses}`}>
                  <li>• Software Development</li>
                  <li>• Marketing Automation</li>
                  <li>• Analytics & Reporting</li>
                  <li>• API Integration</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Experience & Education</h2>
              <p className={`text-xl ${textClasses}`}>My journey in AI-powered marketing and continuous learning</p>
            </div>

            {/* Experience Timeline */}
            <div className={`${cardClasses} rounded-2xl p-8 shadow-lg`}>
              <h3 className="text-2xl font-bold mb-8">Professional Experience</h3>
              <div className="space-y-8">
                <div className="flex space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-2">Content Creator & Social Media Manager</h4>
                    <p className="text-blue-600 font-medium mb-3">Self-Employed • 2023 - Present</p>
                    <p className={`${textClasses} mb-4`}>
                      Managing comprehensive social media presence across WhatsApp, TikTok, and Facebook for upcoming business venture. 
                      Leveraging AI tools to create engaging content and implement automated marketing strategies.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold mb-2">Key Achievements:</h5>
                        <ul className={`space-y-1 text-sm ${textClasses}`}>
                          <li>• 300% increase in engagement rates</li>
                          <li>• 100+ pieces of AI-generated content</li>
                          <li>• Automated content scheduling system</li>
                          <li>• Multi-platform brand consistency</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold mb-2">Technologies Used:</h5>
                        <div className="flex flex-wrap gap-2">
                          {["ChatGPT", "Midjourney", "InVideo", "CapCut", "Figma"].map((tech) => (
                            <span key={tech} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded text-xs">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Zap className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-2">AI Integration & Automation Specialist</h4>
                    <p className="text-purple-600 font-medium mb-3">Personal Projects • Ongoing</p>
                    <p className={`${textClasses} mb-4`}>
                      Researching and implementing AI tools to optimize marketing workflows and reduce manual tasks. 
                      Combining software development skills with marketing expertise to create innovative solutions.
                    </p>
                    <ul className={`space-y-1 text-sm ${textClasses}`}>
                      <li>• Developed automated content creation workflows</li>
                      <li>• Integrated multiple AI tools for seamless marketing processes</li>
                      <li>• Created custom solutions for small business marketing challenges</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className={`${cardClasses} rounded-2xl p-8 shadow-lg`}>
              <h3 className="text-2xl font-bold mb-8">Education & Certifications</h3>
              <div className="space-y-6">
                <div className="flex space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-2">Digital Marketing & AI Bootcamp</h4>
                    <p className="text-green-600 font-medium mb-3">Certificate Pending • Expected December 2024</p>
                    <p className={textClasses}>
                      Comprehensive training in AI integration, marketing automation, and modern digital strategies. 
                      Focus on practical implementation of AI tools in marketing workflows.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Star className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-2">HubSpot Digital Marketing Certificate</h4>
                    <p className="text-orange-600 font-medium mb-3">Certified • 2024</p>
                    <p className={textClasses}>
                      Advanced certification covering inbound marketing, content strategy, marketing automation, 
                      and analytics. Demonstrated proficiency in modern marketing methodologies.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-8">What People Say</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                  <p className="text-blue-100 mb-4 italic">
                    "Tinotenda's ability to leverage AI tools for content creation is impressive. The engagement 
                    rates on our social media increased dramatically after implementing his strategies."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">Business Partner</p>
                      <p className="text-blue-200 text-sm">Upcoming Venture</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                  <p className="text-blue-100 mb-4 italic">
                    "His technical background combined with marketing expertise makes him uniquely qualified 
                    to implement AI-powered marketing solutions that actually work."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold">Colleague</p>
                      <p className="text-blue-200 text-sm">Tech Industry</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-800' : 'bg-gray-900'} text-white py-12`}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Ready to Collaborate?</h3>
              <p className="text-gray-300 mb-6">
                Let's discuss how AI-powered marketing can transform your business growth.
              </p>
              <div className="flex space-x-4">
                <button 
                  onClick={handleGetInTouch}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Get In Touch
                </button>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• AI Content Creation</li>
                <li>• Social Media Management</li>
                <li>• Marketing Automation</li>
                <li>• Brand Strategy</li>
                <li>• Video Content Production</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact Info</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>0771 629 805</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>hovetinotenda50@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Harare, Zimbabwe</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Tinotenda Hove. Ready to revolutionize marketing with AI.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;