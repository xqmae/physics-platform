import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-xl">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-4 md:mb-0 space-x-reverse">
            <div className="flex items-center space-x-3 space-x-reverse bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
              {/* الحاوية الأساسية للصورة */}
              <div className="bg-white p-3 rounded-xl shadow-lg">
                {/* 
                  الحجم: 160px × 160px 
                  object-contain: لعرض الصورة كاملة
                  p-0: بدون padding داخلي للاستفادة من المساحة كاملة
                  drop-shadow-md: إضافة ظل للصورة نفسها
                */}
                <div className="flex items-center justify-center h-40 w-40 overflow-hidden rounded-lg">
                  <img 
                    src="/images/kau-logo.png" 
                    alt="شعار جامعة الملك عبدالعزيز" 
                    className="h-full w-full object-contain p-0 drop-shadow-md"
                  />
                </div>
              </div>
              
              {/* نص الجامعة والقسم */}
              <div className="pr-2">
                <p className="text-xl font-bold leading-tight text-white">
                  جامعة الملك عبدالعزيز
                </p>
                <p className="text-sm text-primary-100 mt-2 font-medium">
                  قسم الفيزياء - كلية العلوم
                </p>
                <p className="text-xs text-primary-200 mt-1">
                  King Abdulaziz University | Physics Department
                </p>
              </div>
            </div>
            
            {/* عنوان المنصة */}
            <div className="text-right">
              <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                المنصة الأكاديمية للفيزياء
              </h1>
              <p className="text-primary-100 mt-2 text-base font-medium">
                نظام إدارة المواد الدراسية المتكامل
              </p>
              <p className="text-primary-200 mt-1 text-sm">
                Physics Academic Course Management System
              </p>
            </div>
          </div>
          
          {/* علامة النظام المعتمد */}
          <div className="flex items-center space-x-3 space-x-reverse mt-4 md:mt-0">
            <div className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
              <div className="flex items-center space-x-2 space-x-reverse">
                <svg className="h-5 w-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-bold">نظام معتمد</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-primary-400 to-primary-300 px-4 py-2 rounded-full shadow-lg">
              <span className="text-sm font-bold text-white">الإصدار 2.0</span>
            </div>
          </div>
        </div>
        
        {/* وصف إضافي */}
        <div className="mt-4 pt-4 border-t border-white/20 text-center md:text-right">
          <p className="text-sm text-primary-100 font-medium">
            🎓 نظام مصمم خصيصاً لطلاب قسم الفيزياء | خطة دراسية متكاملة | دليل أكاديمي تفاعلي
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;