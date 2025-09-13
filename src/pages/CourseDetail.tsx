import React from 'react';
import { useParams } from 'react-router-dom';
import { Clock, Users, Award, CheckCircle, Star, Phone, Mail } from 'lucide-react';

const CourseDetail = () => {
  const { courseId } = useParams();

  // Course data (in a real app, this would come from an API)
  const courseData: { [key: string]: any } = {
    'ielts': {
      title: 'IELTS Preparation',
      category: 'Senior Course',
      duration: '3-6 months',
      mode: 'Online/Offline',
      description: 'Comprehensive IELTS training program designed to help you achieve your target band score. Our expert trainers provide personalized attention and proven strategies for all four modules.',
      modules: [
        'Reading Comprehension',
        'Writing Task 1 & 2',
        'Listening Skills',
        'Speaking Practice'
      ],
      features: [
        'Mock Tests with detailed feedback',
        'Individual attention and doubt clearing',
        'Score guarantee program',
        'Flexible batch timings',
        'Study materials included',
        'Online practice portal access'
      ],
      testimonials: [
        {
          name: 'Priya Sharma',
          score: 'Band 8.5',
          text: 'Excellent coaching! The teachers are very supportive and the study material is comprehensive.'
        },
        {
          name: 'Rahul Gupta',
          score: 'Band 7.5',
          text: 'Got my desired score in the first attempt. Highly recommend Grandmasters for IELTS preparation.'
        }
      ],
      faqs: [
        {
          question: 'What is the minimum score guarantee?',
          answer: 'We provide a score guarantee based on your initial assessment. Typically, we guarantee a minimum improvement of 1-1.5 bands.'
        },
        {
          question: 'How many mock tests are included?',
          answer: 'The course includes 10+ full-length mock tests with detailed performance analysis and feedback.'
        },
        {
          question: 'Can I switch between online and offline classes?',
          answer: 'Yes, we offer flexible learning options. You can switch between online and offline modes based on your convenience.'
        }
      ]
    },
    'abacus': {
      title: 'Abacus',
      category: 'Junior Course',
      duration: '6-12 months',
      mode: 'Online/Offline',
      description: 'Mental math training using the ancient abacus technique. This course helps children develop faster calculation skills and improves concentration and memory.',
      modules: [
        'Basic Abacus Operations',
        'Mental Calculation Techniques',
        'Speed Building Exercises',
        'Advanced Problem Solving'
      ],
      features: [
        'Age-appropriate teaching methods',
        'Individual progress tracking',
        'Regular competitions and assessments',
        'Certificate upon completion',
        'Parent progress reports',
        'Fun learning activities'
      ],
      testimonials: [
        {
          name: 'Mrs. Patel (Parent)',
          score: 'Excellent Results',
          text: 'My son can now calculate faster than a calculator! His concentration has improved significantly.'
        },
        {
          name: 'Mr. Singh (Parent)',
          score: 'Highly Satisfied',
          text: 'The teachers are patient and understanding. My daughter loves attending the classes.'
        }
      ],
      faqs: [
        {
          question: 'What age is best to start abacus?',
          answer: 'Children between 5-12 years old benefit the most from abacus training as their brain is most receptive to new learning patterns.'
        },
        {
          question: 'Will my child need to carry an abacus everywhere?',
          answer: 'No, the goal is to develop mental calculation abilities. After training, children can perform calculations mentally without the physical abacus.'
        },
        {
          question: 'How long does it take to see results?',
          answer: 'Most children show noticeable improvement in calculation speed and accuracy within 2-3 months of regular practice.'
        }
      ]
    }
  };

  const course = courseData[courseId || ''] || courseData['ielts'];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 text-white rounded-2xl p-8 mb-12">
          <div className="max-w-4xl">
            <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              {course.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl text-red-100 mb-6">{course.description}</p>
            
            <div className="flex flex-wrap gap-6 text-red-100">
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                <span>{course.mode}</span>
              </div>
              <div className="flex items-center">
                <Award className="h-5 w-5 mr-2" />
                <span>Certificate Included</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Modules */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Modules</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.modules.map((module: string, index: number) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                    <span className="font-medium text-gray-900">{module}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
              <div className="space-y-3">
                {course.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Testimonials</h2>
              <div className="space-y-6">
                {course.testimonials.map((testimonial: any, index: number) => (
                  <div key={index} className="border-l-4 border-red-600 pl-6">
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                      <span className="ml-2 font-semibold text-green-600">{testimonial.score}</span>
                    </div>
                    <p className="text-gray-700 mb-2">"{testimonial.text}"</p>
                    <p className="font-semibold text-gray-900">- {testimonial.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {course.faqs.map((faq: any, index: number) => (
                  <div key={index}>
                    <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Enrollment Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Enroll Now</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-semibold">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Mode:</span>
                  <span className="font-semibold">{course.mode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Certificate:</span>
                  <span className="font-semibold">Yes</span>
                </div>
              </div>
              
              <button className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors mb-4">
                Enroll Now
              </button>
              
              <div className="text-center text-gray-600 text-sm mb-4">
                Or contact us for more information
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+91 98887 00083</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>rahul.lee@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Why Choose Grandmasters?</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>16+ years of experience</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>14,000+ students trained</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>Expert faculty</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>Flexible timings</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>Individual attention</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;