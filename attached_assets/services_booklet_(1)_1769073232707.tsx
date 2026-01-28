import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Share2, Cloud, Globe, Database, Headphones, Shield, Briefcase, Code, Users } from 'lucide-react';

const ServicesBooklet = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const autoRotateTimerRef = useRef(null);
  const pauseTimerRef = useRef(null);

  const services = [
    {
      icon: Share2,
      title: "Digital Marketing Services",
      gradient: "from-slate-50 to-blue-50",
      accent: "bg-blue-600",
      services: [
        "Search Engine Optimization (SEO)",
        "Pay-Per-Click (PPC) & Google Ads",
        "Social Media Marketing",
        "Content Marketing & Copywriting",
        "Email Marketing Campaigns",
        "Influencer Marketing"
      ]
    },
    {
      icon: Cloud,
      title: "Cloud, Hosting & Microsoft 365",
      gradient: "from-slate-50 to-cyan-50",
      accent: "bg-cyan-600",
      services: [
        "Cloud Architecture & Deployment",
        "Web & Email Hosting",
        "Microsoft 365 Licensing & Setup",
        "Cloud Migration",
        "Hybrid & Multi-Cloud Solutions",
        "Backup & Disaster Recovery"
      ]
    },
    {
      icon: Database,
      title: "AI and Data Analytics",
      gradient: "from-slate-50 to-violet-50",
      accent: "bg-violet-600",
      services: [
        "Machine Learning & AI Development",
        "Business Intelligence & Analytics",
        "Real-Time Data Processing",
        "Computer Vision & NLP",
        "Data Engineering & Pipelines",
        "Intelligent Automation"
      ]
    },
    {
      icon: Globe,
      title: "IT Infrastructure & Networking",
      gradient: "from-slate-50 to-emerald-50",
      accent: "bg-emerald-600",
      services: [
        "Server Implementation & Support",
        "LAN/WAN Setup & Management",
        "VPN & Remote Connectivity",
        "Network Monitoring & Optimization",
        "Datacenter Setup",
        "Structured Cabling"
      ]
    },
    {
      icon: Headphones,
      title: "IT Support, Remote Support & AMC",
      gradient: "from-slate-50 to-amber-50",
      accent: "bg-amber-600",
      services: [
        "Helpdesk & Ticketing",
        "Annual Maintenance Contract",
        "Hardware & Software Support",
        "Remote Tuning & Fixes",
        "RMM Monitoring",
        "Security Patches"
      ]
    },
    {
      icon: Shield,
      title: "Cybersecurity Solutions",
      gradient: "from-slate-50 to-rose-50",
      accent: "bg-rose-600",
      services: [
        "VAPT (Penetration Testing)",
        "Firewall, IDS/IPS",
        "Endpoint Security & Antivirus",
        "SIEM & SOC Monitoring",
        "Encryption & Secure Backup",
        "User Awareness Training"
      ]
    },
    {
      icon: Briefcase,
      title: "ITSM, Compliance & Consulting",
      gradient: "from-slate-50 to-indigo-50",
      accent: "bg-indigo-600",
      services: [
        "ITIL Process Implementation",
        "IT Strategy & Roadmap",
        "Risk Management Audits",
        "Digital Transformation",
        "Cloud Adoption Strategy",
        "Regulatory Compliance (PCI-DSS, SOC 2)"
      ]
    },
    {
      icon: Code,
      title: "Software Development & Web Design",
      gradient: "from-slate-50 to-purple-50",
      accent: "bg-purple-600",
      services: [
        "Website Development",
        "Mobile App Development",
        "CRM & ERP Development",
        "API Integrations",
        "UI/UX Design",
        "Website Maintenance"
      ]
    },
    {
      icon: Users,
      title: "IT Staff Augmentation",
      gradient: "from-slate-50 to-teal-50",
      accent: "bg-teal-600",
      services: [
        "Dedicated Onsite IT Engineers",
        "Remote IT Specialists",
        "Project-Based Staffing",
        "Network & System Admins",
        "Helpdesk Outsourcing",
        "Contract / Long-Term Hiring"
      ]
    }
  ];

  // Auto-rotation effect
  useEffect(() => {
    const startAutoRotate = () => {
      autoRotateTimerRef.current = setInterval(() => {
        if (!isPaused && !isFlipping) {
          setCurrentPage((prev) => {
            if (prev >= services.length - 1) {
              return 0; // Loop back to first page
            }
            return prev + 1;
          });
        }
      }, 3000);
    };

    if (!isPaused) {
      startAutoRotate();
    }

    return () => {
      if (autoRotateTimerRef.current) {
        clearInterval(autoRotateTimerRef.current);
      }
    };
  }, [isPaused, isFlipping, services.length]);

  // Handle pause timer
  useEffect(() => {
    if (isPaused) {
      // Clear any existing pause timer
      if (pauseTimerRef.current) {
        clearTimeout(pauseTimerRef.current);
      }

      // Set new pause timer for 10 seconds
      pauseTimerRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 10000);
    }

    return () => {
      if (pauseTimerRef.current) {
        clearTimeout(pauseTimerRef.current);
      }
    };
  }, [isPaused]);

  const handleNext = () => {
    if (currentPage < services.length - 1 && !isFlipping) {
      setIsPaused(true); // Pause auto-rotation
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 400);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsPaused(true); // Pause auto-rotation
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 400);
    }
  };

  const CurrentIcon = services[currentPage].icon;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
      <div className="max-w-7xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              What We Offer
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4">
              Our Services
            </h1>
            <div className="h-1 w-24 bg-slate-900 mx-auto"></div>
          </div>
          <p className="text-slate-600 text-lg mt-6 max-w-2xl mx-auto">
            Comprehensive IT solutions tailored to your business needs
          </p>
        </div>

        {/* Booklet Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Book Shadow */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-200/20 to-slate-300/30 blur-2xl transform translate-y-8"></div>
          
          {/* Main Book */}
          <div className="relative">
            <div 
              className={`relative bg-white border border-slate-200 shadow-2xl transition-all duration-400 ${
                isFlipping ? 'scale-98' : 'scale-100'
              }`}
              style={{
                transformStyle: 'preserve-3d',
                minHeight: '600px'
              }}
            >
              {/* Left Page - Cover/Info */}
              <div className="absolute left-0 top-0 w-1/2 h-full border-r border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-12 flex flex-col justify-between">
                <div>
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${services[currentPage].accent} mb-6 shadow-lg`}>
                    <CurrentIcon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h2 className="text-3xl font-bold text-white leading-tight mb-4">
                    {services[currentPage].title}
                  </h2>
                  
                  <div className="w-16 h-0.5 bg-white/30 mb-6"></div>
                  
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Professional solutions designed to elevate your business operations and drive sustainable growth.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white/60 text-xs">
                    <div className="w-8 h-0.5 bg-white/30"></div>
                    <span>Page {currentPage + 1} of {services.length}</span>
                  </div>
                  
                  {/* Page Dots */}
                  <div className="flex gap-1.5">
                    {services.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          if (!isFlipping && idx !== currentPage) {
                            setIsPaused(true); // Pause auto-rotation
                            setIsFlipping(true);
                            setTimeout(() => {
                              setCurrentPage(idx);
                              setIsFlipping(false);
                            }, 400);
                          }
                        }}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          idx === currentPage 
                            ? 'bg-white w-8' 
                            : 'bg-white/30 w-1 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Page - Content */}
              <div className={`absolute right-0 top-0 w-1/2 h-full bg-gradient-to-br ${services[currentPage].gradient} p-12`}>
                <div className="h-full flex flex-col">
                  <div className="mb-8">
                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                      Services Included
                    </h3>
                  </div>

                  <div className="space-y-3 flex-1">
                    {services[currentPage].services.map((service, idx) => (
                      <div 
                        key={idx}
                        className="group bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md hover:border-slate-300 transition-all duration-200 cursor-pointer"
                        style={{
                          animation: `slideIn 0.5s ease-out ${idx * 0.08}s both`
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-1.5 h-1.5 rounded-full ${services[currentPage].accent} mt-2 flex-shrink-0`}></div>
                          <p className="text-slate-700 font-medium text-sm group-hover:text-slate-900 transition-colors">
                            {service}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <button className={`w-full ${services[currentPage].accent} text-white py-3 px-6 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity shadow-md`}>
                      Learn More
                    </button>
                  </div>
                </div>
              </div>

              {/* Book Spine Effect */}
              <div className="absolute left-1/2 top-0 w-1 h-full bg-gradient-to-b from-slate-300 via-slate-400 to-slate-300 transform -translate-x-1/2 shadow-lg"></div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            disabled={currentPage === 0 || isFlipping}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-20 bg-slate-900 text-white rounded-full p-3 shadow-xl transition-all duration-200 ${
              currentPage === 0 || isFlipping
                ? 'opacity-20 cursor-not-allowed'
                : 'hover:bg-slate-800 hover:scale-110'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentPage === services.length - 1 || isFlipping}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-20 bg-slate-900 text-white rounded-full p-3 shadow-xl transition-all duration-200 ${
              currentPage === services.length - 1 || isFlipping
                ? 'opacity-20 cursor-not-allowed'
                : 'hover:bg-slate-800 hover:scale-110'
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-600 mb-6">
            Ready to transform your business with our solutions?
          </p>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-200 shadow-lg hover:shadow-xl">
            Get Started Today
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ServicesBooklet;