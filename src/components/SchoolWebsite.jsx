import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, GraduationCap, Users, BookOpen, Award, ChevronRight, Calendar } from 'lucide-react';
import logo from '../assets/logo.png';
import FeaturedImage from './FeaturedImage';
import SchoolLogo from './SchoolLogo';
import campus from '../assets/images/campus.png';
import classroom from '../assets/images/classroom.png';
import auditorium from '../assets/images/auditorium.png';
import campus2 from '../assets/images/campus2.png';
import classroom2 from '../assets/images/classroom2.png';
import ImageGallery from './ImageGallery';


const campusImages = [
  {
    src: classroom,
    alt: "Classroom",
    label: "Smart Classroom"
  },
  {
    src: auditorium,
    alt: "Auditorium",
    label: "Main Auditorium"
  },
  {
    src: campus2,
    alt: "School Grounds",
    label: "School Campus"
  },
  {
    src: classroom2,
    alt: "Students in Class",
    label: "Interactive Learning"
  }
];


const SchoolWebsite = () => {
  const [currentTemplate, setCurrentTemplate] = useState('modern');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const schoolData = {
    name: "Greenwood International School",
    tagline: "Nurturing Excellence, Inspiring Innovation",
    about: "Greenwood International School is a premier educational institution committed to providing world-class education since 1995. We blend traditional values with modern teaching methodologies to prepare students for global success.",
    stats: [
      { icon: Users, value: "2,500+", label: "Students" },
      { icon: GraduationCap, value: "150+", label: "Faculty" },
      { icon: Award, value: "98%", label: "Success Rate" },
      { icon: BookOpen, value: "50+", label: "Programs" }
    ],
    facilities: [
      "State-of-the-art Science Labs",
      "Modern Computer Centers",
      "Extensive Library with 50,000+ books",
      "Sports Complex with Olympic-size pool",
      "Auditorium with 1,000 seating capacity",
      "Smart Classrooms with Interactive Boards"
    ],
    programs: [
      { name: "Pre-Primary", grades: "Nursery - KG", description: "Play-based learning for young minds" },
      { name: "Primary School", grades: "1st - 5th Grade", description: "Foundation building with core subjects" },
      { name: "Middle School", grades: "6th - 8th Grade", description: "Comprehensive curriculum development" },
      { name: "High School", grades: "9th - 12th Grade", description: "Board exam preparation & career guidance" }
    ],
    contact: {
      phone: "+91 40 1234 5678",
      email: "admissions@greenwood.edu",
      address: "123 Education Street, Knowledge Park, Hyderabad, Telangana 500001"
    }
  };

  // Modern & Minimalist Template
  const ModernTemplate = () => (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <SchoolLogo size="w-16 h-16" />
              <div>
                <h1 className="text-2xl font-light text-gray-900">{schoolData.name}</h1>
                <p className="text-xs text-gray-500">{schoolData.tagline}</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-gray-900 transition">About</a>
              <a href="#programs" className="text-gray-700 hover:text-gray-900 transition">Programs</a>
              <a href="#facilities" className="text-gray-700 hover:text-gray-900 transition">Facilities</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 transition">Contact</a>
              <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">Apply Now</button>
            </nav>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-light text-gray-900 mb-6">Admissions Open for 2025-26</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">Join our community of learners and discover your true potential in an environment that celebrates curiosity and innovation.</p>
              <div className="flex space-x-4">
                <button className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition">Enroll Now</button>
                <button className="border border-gray-900 text-gray-900 px-8 py-3 rounded-full hover:bg-gray-50 transition">Schedule Tour</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {schoolData.stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-sm">
                  <stat.icon className="w-8 h-8 text-gray-400 mb-3" />
                  <div className="text-3xl font-light text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturedImage
        src={campus}
        title="Welcome to GreenWood International School"
        subtitle="A place where learning meets excellence"
      />

      <ImageGallery
        title="Our Campus"
        images={campusImages}
        template={currentTemplate}
      />


      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-light text-gray-900 mb-8">About Us</h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">{schoolData.about}</p>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-light text-gray-900 mb-12">Academic Programs</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolData.programs.map((program, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg hover:shadow-lg transition">
                <h3 className="text-xl font-medium text-gray-900 mb-2">{program.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{program.grades}</p>
                <p className="text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Facilities Section */}
      <section id="facilities" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Title */}
          <h2 className="text-4xl font-light text-gray-900 mb-12 text-center">
            Our Facilities
          </h2>

          {/* Facilities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {schoolData.facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 mt-3 bg-gray-900 rounded-full"></div>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {facility}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 mt-1" />
              <div>
                <h3 className="font-medium mb-2">Phone</h3>
                <p className="text-gray-400">{schoolData.contact.phone}</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 mt-1" />
              <div>
                <h3 className="font-medium mb-2">Email</h3>
                <p className="text-gray-400">{schoolData.contact.email}</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 mt-1" />
              <div>
                <h3 className="font-medium mb-2">Address</h3>
                <p className="text-gray-400">{schoolData.contact.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  // Classic & Traditional Template
  const ClassicTemplate = () => (
    <div className="min-h-screen bg-amber-50 font-serif">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900 to-amber-800 text-amber-50 border-b-4 border-amber-600">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="text-center mb-4">
            <div className="flex justify-center mb-3">
              <SchoolLogo size="w-20 h-20" />
            </div>

            <h1 className="text-4xl font-bold mb-2">{schoolData.name}</h1>
            <p className="text-amber-200 italic text-lg">{schoolData.tagline}</p>
          </div>
          <nav className="hidden md:flex justify-center space-x-8 pt-4 border-t border-amber-700">
            <a href="#about" className="text-amber-100 hover:text-white transition font-medium">About</a>
            <a href="#programs" className="text-amber-100 hover:text-white transition font-medium">Programs</a>
            <a href="#facilities" className="text-amber-100 hover:text-white transition font-medium">Facilities</a>
            <a href="#contact" className="text-amber-100 hover:text-white transition font-medium">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-amber-100 to-amber-50 py-16 border-b-2 border-amber-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="bg-white border-4 border-amber-800 rounded-lg p-12 shadow-2xl">
            <h2 className="text-5xl font-bold text-amber-900 mb-6">Admissions Open 2025-26</h2>
            <p className="text-xl text-amber-800 mb-8 leading-relaxed max-w-3xl mx-auto">
              Established in 1995, we continue our legacy of academic excellence and character development
            </p>
            <button className="bg-amber-800 text-white px-10 py-4 rounded-md hover:bg-amber-900 transition text-lg font-semibold shadow-lg">
              Apply for Admission
            </button>
          </div>
        </div>
      </section>
      <FeaturedImage
        src={campus}
        title="Welcome to GreenWood International School"
        subtitle="A place where learning meets excellence"
      />

      <ImageGallery
        title="Our Campus"
        images={campusImages}
        template={currentTemplate}
      />



      {/* Stats */}
      <section className="py-12 bg-amber-900 text-amber-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {schoolData.stats.map((stat, idx) => (
              <div key={idx} className="text-center border-r border-amber-700 last:border-r-0">
                <stat.icon className="w-10 h-10 mx-auto mb-3 text-amber-300" />
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-amber-200 text-sm uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-900 mb-8 text-center border-b-4 border-amber-800 pb-4 inline-block">Our Heritage</h2>
          <p className="text-lg text-gray-700 leading-relaxed text-center mt-8">{schoolData.about}</p>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-16 bg-amber-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-900 mb-12 text-center">Academic Programs</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {schoolData.programs.map((program, idx) => (
              <div key={idx} className="bg-white border-2 border-amber-800 rounded-lg p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-amber-900 mb-3">{program.name}</h3>
                <p className="text-amber-700 font-semibold mb-4">{program.grades}</p>
                <p className="text-gray-700 leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-900 mb-12 text-center">World-Class Facilities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolData.facilities.map((facility, idx) => (
              <div key={idx} className="flex items-start space-x-3 bg-amber-50 p-4 rounded-lg border-l-4 border-amber-800">
                <ChevronRight className="w-5 h-5 text-amber-800 mt-1 flex-shrink-0" />
                <p className="text-gray-700">{facility}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 bg-amber-900 text-amber-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Contact Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Phone className="w-12 h-12 mx-auto mb-4 text-amber-300" />
              <h3 className="font-bold mb-2 text-xl">Phone</h3>
              <p className="text-amber-200">{schoolData.contact.phone}</p>
            </div>
            <div className="text-center">
              <Mail className="w-12 h-12 mx-auto mb-4 text-amber-300" />
              <h3 className="font-bold mb-2 text-xl">Email</h3>
              <p className="text-amber-200">{schoolData.contact.email}</p>
            </div>
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-amber-300" />
              <h3 className="font-bold mb-2 text-xl">Address</h3>
              <p className="text-amber-200">{schoolData.contact.address}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  // Vibrant & Engaging Template
  const VibrantTemplate = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <SchoolLogo size="w-16 h-16" center />
              <div>
                <h1 className="text-3xl font-bold">{schoolData.name}</h1>
                <p className="text-sm text-purple-200">{schoolData.tagline}</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#about" className="hover:text-yellow-300 transition font-semibold">About</a>
              <a href="#programs" className="hover:text-yellow-300 transition font-semibold">Programs</a>
              <a href="#facilities" className="hover:text-yellow-300 transition font-semibold">Facilities</a>
              <a href="#contact" className="hover:text-yellow-300 transition font-semibold">Contact</a>
              <button className="bg-yellow-400 text-purple-900 px-6 py-2 rounded-full hover:bg-yellow-300 transition font-bold shadow-lg">Enroll Now!</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 opacity-20 animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full text-xl font-bold mb-6 shadow-lg">
              Admissions Open for 2025-26!
            </div>
            <h2 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 mb-6">
              Where Learning Meets Fun!
            </h2>
            <p className="text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Join our vibrant community and unlock your child's limitless potential!
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-full hover:shadow-2xl transition text-lg font-bold transform hover:scale-105">
                Apply Now!
              </button>
              <button className="bg-white border-4 border-purple-600 text-purple-600 px-10 py-4 rounded-full hover:bg-purple-50 transition text-lg font-bold transform hover:scale-105">
                Virtual Tour
              </button>
            </div>
          </div>
            
          <FeaturedImage
            src={campus}
            title="Welcome to GreenWood International School"
            subtitle="A place where learning meets excellence"
          />
          <ImageGallery
            title="Our Campus"
            images={campusImages}
            template={currentTemplate}
          />



          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {schoolData.stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 border-4 border-purple-200">
                <stat.icon className="w-12 h-12 text-pink-500 mb-3 mx-auto" />
                <div className="text-4xl font-bold text-purple-600 mb-2 text-center">{stat.value}</div>
                <div className="text-sm text-gray-600 text-center font-semibold uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-12">
            About Our Amazing School!
          </h2>
          <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-10 shadow-xl">
            <p className="text-xl text-gray-700 leading-relaxed">{schoolData.about}</p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-12">
            Our Exciting Programs!
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolData.programs.map((program, idx) => {
              const colors = ['from-purple-500 to-pink-500', 'from-pink-500 to-blue-500', 'from-blue-500 to-purple-500', 'from-purple-500 to-pink-500'];
              return (
                <div key={idx} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2">
                  <div className={`bg-gradient-to-r ${colors[idx]} text-white text-center py-3 px-4 rounded-xl mb-4 font-bold text-xl`}>
                    {program.name}
                  </div>
                  <p className="text-purple-600 font-bold mb-3 text-center">{program.grades}</p>
                  <p className="text-gray-600 text-center">{program.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-12">
            Amazing Facilities! 
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolData.facilities.map((facility, idx) => (
              <div key={idx} className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition transform hover:scale-105">
                <div className="flex items-start space-x-3">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full p-2 flex-shrink-0">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                  <p className="text-gray-700 font-semibold">{facility}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-extrabold text-center mb-12">Let's Connect! </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-20 rounded-2xl p-8 text-center backdrop-blur-sm">
              <Phone className="w-16 h-16 mx-auto mb-4" />
              <h3 className="font-bold mb-3 text-2xl">Call Us!</h3>
              <p className="text-purple-100">{schoolData.contact.phone}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-8 text-center backdrop-blur-sm">
              <Mail className="w-16 h-16 mx-auto mb-4" />
              <h3 className="font-bold mb-3 text-2xl">Email Us!</h3>
              <p className="text-purple-100">{schoolData.contact.email}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-8 text-center backdrop-blur-sm">
              <MapPin className="w-16 h-16 mx-auto mb-4" />
              <h3 className="font-bold mb-3 text-2xl">Visit Us!</h3>
              <p className="text-purple-100">{schoolData.contact.address}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Template Selector - Fixed at top */}
      <div className="fixed bottom-1 right-5 z-50 bg-white rounded-lg shadow-2xl p-4 border-2 border-gray-200">
        <h3 className="text-sm font-bold text-gray-700 mb-3 text-center">Choose Template</h3>
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => setCurrentTemplate('modern')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              currentTemplate === 'modern'
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Modern & Minimalist
          </button>
          <button
            onClick={() => setCurrentTemplate('classic')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              currentTemplate === 'classic'
                ? 'bg-amber-800 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Classic & Traditional
          </button>
          <button
            onClick={() => setCurrentTemplate('vibrant')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              currentTemplate === 'vibrant'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Vibrant & Engaging
          </button>
        </div>
      </div>

      {/* Render Selected Template */}
      {currentTemplate === 'modern' && <ModernTemplate />}
      {currentTemplate === 'classic' && <ClassicTemplate />}
      {currentTemplate === 'vibrant' && <VibrantTemplate />}
    </div>
  );
};

export default SchoolWebsite;