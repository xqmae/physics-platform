import React, { useState, useRef, useEffect } from 'react'; // ⬅️ التعديل 1
import { subjectsData, terms } from '../data/subjects';

const HomePage: React.FC = () => {
  const [selectedTerm, setSelectedTerm] = useState<number>(1);
  const subjectsSectionRef = useRef<HTMLDivElement>(null); // ⬅️ التعديل 2
  
  const filteredSubjects = subjectsData.filter(subject => subject.term === selectedTerm);
  const selectedTermInfo = terms.find(term => term.id === selectedTerm);

  // ⬇️ التعديل 3: Auto scroll لكل الفصول
  useEffect(() => {
    if (subjectsSectionRef.current) {
      setTimeout(() => {
        subjectsSectionRef.current?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start'
        });
      }, 100);
    }
  }, [selectedTerm]);

  return (
    <div className="min-h-screen font-alexandria relative">
      {/* تم إزالة الهيدر بالكامل هنا */}
      
      {/* ========== الخلفية المائية - شفافية 50% ========== */}
     <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100">
  {/* صورة الخلفية */}
  <div 
    className="absolute inset-0 opacity-50"
    style={{
      backgroundImage: "url('/images/kau-background.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed"
    }}
  />
  
  {/* Gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-transparent"></div>
</div>
      
      {/* ========== المحتوى الرئيسي ========== */}
      <div className="container mx-auto px-4 py-8 relative z-10 pt-20">
        
        {/* ========== ترحيب - خلفية شفافة 40% ========== */}
        <div className="text-center mb-12 bg-white/40 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            مرحباً بكم في المنصة الأكاديمية
          </h1>
          <p className="text-lg text-gray-800 max-w-3xl mx-auto leading-relaxed">
            منصة متكاملة تساعد طلاب قسم الفيزياء على فهم خطتهم الدراسية، 
            واستكشاف المواد. ومعرفة أهمية وتطبيقات كل مادة في الحياة العملية.
          </p>
        </div>

        {/* ========== إحصائيات - خلفية شفافة 40% ========== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/40 p-6 rounded-xl shadow-md text-center border border-white/20 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300 hover:border-primary-200/50">
            <svg className="h-8 w-8 text-primary-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <div className="text-2xl font-bold text-gray-800">{subjectsData.length}</div>
            <div className="text-gray-800">مادة دراسية</div>
          </div>
          
          <div className="bg-white/40 p-6 rounded-xl shadow-md text-center border border-white/20 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300 hover:border-primary-200/50">
            <svg className="h-8 w-8 text-primary-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="text-2xl font-bold text-gray-800">{terms.length}</div>
            <div className="text-gray-800">فصول دراسية</div>
          </div>
          
          <div className="bg-white/40 p-6 rounded-xl shadow-md text-center border border-white/20 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300 hover:border-primary-200/50">
            <svg className="h-8 w-8 text-primary-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-2xl font-bold text-gray-800">4</div>
            <div className="text-gray-800">سنوات أكاديمية</div>
          </div>
          
          <div className="bg-white/40 p-6 rounded-xl shadow-md text-center border border-white/20 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300 hover:border-primary-200/50">
            <svg className="h-8 w-8 text-primary-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-2xl font-bold text-gray-800">180</div>
            <div className="text-gray-800">ساعة معتمدة</div>
          </div>
        </div>

        {/* ========== اختيار الفصل الدراسي - خلفية شفافة 40% ========== */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-8 border border-white/20">
          <div className="flex items-center mb-8 space-x-reverse">
            <div className="bg-primary-100/60 p-3 rounded-full">
              <svg className="h-7 w-7 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="mr-3">
              <h2 className="text-2xl font-bold text-gray-800">اختر الفصل الدراسي</h2>
              <p className="text-gray-800 mt-1 text-sm">
                4 سنوات أكاديمية | 8 فصول دراسية
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
            {terms.map((term) => {
              const isSelected = selectedTerm === term.id;
              
              return (
                <button
                  key={term.id}
                  onClick={() => setSelectedTerm(term.id)}
                  className={`
                    relative p-4 rounded-xl text-center transition-all duration-300
                    ${isSelected ? 'bg-primary-500 text-white ring-2 ring-primary-300/50 shadow-lg transform scale-105' : 'bg-white/40 hover:bg-white/60 text-gray-800 border border-white/20'}
                    hover:shadow-md
                  `}
                >
                  <div className="text-2xl font-bold mb-2">
                    {term.id}
                  </div>
                  
                  <div className="text-xs font-medium">
                    {term.name}
                  </div>
                  
                  <div className="text-xs mt-1 opacity-80">
                    {term.year}
                  </div>
                  
                  {isSelected && (
                    <div className="absolute -top-2 -right-2 bg-white/80 rounded-full p-1.5 shadow-lg">
                      <svg className="h-4 w-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          
          {selectedTerm && (
            <div className="mt-6 p-4 bg-gradient-to-r from-primary-50/40 to-white/40 rounded-lg border border-primary-100/40 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <p className="text-primary-800 font-medium">
                  <span className="font-bold text-lg">{terms.find(t => t.id === selectedTerm)?.name}</span>
                  <span className="text-primary-700 mx-2">-</span>
                  {terms.find(t => t.id === selectedTerm)?.year}
                </p>
                <button 
                  onClick={() => {
                    const subjectsSection = document.getElementById('subjects-section');
                    if (subjectsSection) {
                      subjectsSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="flex items-center space-x-1 space-x-reverse text-sm bg-primary-200/60 text-primary-800 px-3 py-1.5 rounded-full hover:bg-primary-300/60 transition-colors"
                >
                  <span>عرض المواد</span>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ========== المواد الدراسية - خلفية شفافة 40% ========== */}
        <div 
          id="subjects-section" 
          ref={subjectsSectionRef} // ⬅️ التعديل 4
          className="bg-white/40 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-8 border border-white/20"
        >
          <div className="flex justify-between items-center mb-8 space-x-reverse">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                المواد الدراسية للفصل {selectedTerm}
              </h2>
              <p className="text-gray-800 mt-1">
                {selectedTermInfo?.name} - {selectedTermInfo?.year}
              </p>
            </div>
            <div className="bg-primary-100/60 text-primary-800 px-5 py-2.5 rounded-full font-bold shadow-md backdrop-blur-sm">
              {filteredSubjects.length} مادة
            </div>
          </div>

          {filteredSubjects.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredSubjects.map((subject) => (
                <div key={subject.id} className="bg-white/40 rounded-xl shadow-lg p-6 border border-white/20 hover:shadow-xl transition-all duration-300 hover:border-primary-200/50 backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-5 space-x-reverse">
                    <div>
                      <div className="flex items-center space-x-3 space-x-reverse mb-3">
                        <div className="bg-primary-100/60 p-2 rounded-full">
                          <svg className="h-5 w-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{subject.name}</h3>
                          <div className="flex items-center space-x-3 space-x-reverse text-sm text-gray-800 mt-1">
                            <span className="bg-white/40 px-3 py-1 rounded-full backdrop-blur-sm">
                              {subject.code}
                            </span>
                            <span className="bg-primary-100/60 text-primary-800 px-3 py-1 rounded-full backdrop-blur-sm">
                              {subject.credits} ساعة
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-800 mb-5 leading-relaxed border-r-4 border-primary-100/40 pr-4">{subject.description}</p>
                  
                  <div className="space-y-4">
                    <div className="bg-blue-50/40 p-4 rounded-lg border-r-4 border-blue-300/40 backdrop-blur-sm">
                      <div className="flex items-center space-x-3 space-x-reverse mb-2">
                        <div className="bg-blue-100/60 p-1.5 rounded-full">
                          <svg className="h-4 w-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h4 className="font-semibold text-blue-800">أهمية المادة</h4>
                      </div>
                      <p className="text-blue-800 pr-2">{subject.importance}</p>
                    </div>
                    
                    <div className="bg-emerald-50/40 p-4 rounded-lg border-r-4 border-emerald-300/40 backdrop-blur-sm">
                      <div className="flex items-center space-x-3 space-x-reverse mb-2">
                        <div className="bg-emerald-100/60 p-1.5 rounded-full">
                          <svg className="h-4 w-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <h4 className="font-semibold text-emerald-800">التطبيقات العملية</h4>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {subject.applications.map((app, index) => (
                          <span 
                            key={index}
                            className="bg-emerald-100/60 text-emerald-800 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white/40 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                <svg className="h-12 w-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-medium text-gray-800 mb-2">لا توجد مواد لهذا الفصل بعد</h3>
              <p className="text-gray-700">سيتم إضافة المواد قريباً</p>
            </div>
          )}
        </div>

        {/* ========== نصائح للطلاب - خلفية شفافة 40% ========== */}
        <div className="bg-gradient-to-r from-primary-50/40 to-white/40 border border-primary-100/40 rounded-2xl p-8 shadow-lg backdrop-blur-sm">
          <div className="flex items-center space-x-3 space-x-reverse mb-6">
            <div className="bg-primary-100/60 p-2.5 rounded-full">
              <svg className="h-6 w-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">💡 نصائح للطلاب</h3>
          </div>
          <ul className="space-y-4 text-gray-800">
            <li className="flex items-start space-x-reverse bg-white/40 p-4 rounded-lg backdrop-blur-sm">
              <span className="text-primary-500 ml-3 text-xl">•</span>
              <div>
                <span className="font-bold text-primary-700">راجع المتطلبات:</span>
                <span className="mr-2"> راجع المواد المطلوبة سابقاً قبل التسجيل في المادة الجديدة</span>
              </div>
            </li>
            <li className="flex items-start space-x-reverse bg-white/40 p-4 rounded-lg backdrop-blur-sm">
              <span className="text-primary-500 ml-3 text-xl">•</span>
              <div>
                <span className="font-bold text-primary-700">فهم التطبيقات:</span>
                <span className="mr-2"> حاول فهم التطبيقات العملية لكل مادة لربطها بسوق العمل</span>
              </div>
            </li>
            <li className="flex items-start space-x-reverse bg-white/40 p-4 rounded-lg backdrop-blur-sm">
              <span className="text-primary-500 ml-3 text-xl">•</span>
              <div>
                <span className="font-bold text-primary-700">التواصل الأكاديمي:</span>
                <span className="mr-2"> تواصل مع المشرف الأكاديمي للتخطيط للفصول القادمة</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HomePage;