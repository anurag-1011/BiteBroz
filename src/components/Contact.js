import {
    ArrowLeft,
    Bot,
    CheckCircle,
    ChevronRight,
    ClipboardList,
    CreditCard,
    Loader,
    Mail,
    MapPin,
    MessageSquare,
    MoreVertical,
    Phone,
    RefreshCw,
    Search,
    Send,
    Settings,
    ShoppingBag,
    User,
    X
} from 'lucide-react';
import { useState } from 'react';

const AppStyles = `
:root {
  --color-gradient-start: #E84964;
  --color-gradient-end: #ff5722;
  --color-app-blue: #3b82f6;
  --color-app-bg: #f5f5f5;
}

.bg-app-gradient {
  background: linear-gradient(to right, var(--color-gradient-start), var(--color-gradient-end));
}
.bg-app-blue {
  background-color: var(--color-app-blue);
}
.text-app-blue {
  color: var(--color-app-blue);
}
.text-app-primary {
  color: var(--color-gradient-start);
}
.focus-ring-primary:focus-within {
  border-color: var(--color-gradient-end);
  box-shadow: 0 0 0 3px rgba(255, 87, 34, 0.3);
}
`;

// Kept outside Contact: defined inside, it was rebuilt on every key press and lost focus
const FormInputGroup = ({ Icon, id, placeholder, label, type = 'text', required = false, value, onChange, disabled }) => (
  <div className="py-2 border-b border-gray-100">
    <label htmlFor={id} className="block font-semibold text-gray-700 mb-1 text-xs px-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="flex items-center px-1">
      <Icon size={18} className="text-gray-400 mr-3 min-w-[18px]" />
      <input
        type={type}
        id={id}
        className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-400 text-sm focus:ring-0 focus:border-red-500"
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  </div>
);

const Contact = () => {
  const [view, setView] = useState('helpScreen');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setShowSuccess(false);
    console.log('Submitting Contact Form Data:', formData);

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

      setTimeout(() => {
        setShowSuccess(false);
        setView('helpScreen');
      }, 3000);
    }, 2000);
  };

  const colors = {
    'gradient-start': '#E84964',
    'gradient-end': '#ff5722',
    'app-blue': '#3b82f6',
    'app-bg': '#f5f5f5',
  };

  const CategoryListItem = ({ Icon, title, onClick }) => (
    <div
      className="flex items-center justify-between p-4 last:border-b-0 transition-all duration-150 cursor-pointer border-b border-gray-100 hover:bg-red-50/70"
      onClick={onClick}
    >
      <div className="flex items-center">
        <div
          className="p-2 mr-4 rounded-xl flex items-center justify-center shadow-sm"
          style={{ backgroundColor: colors['gradient-start'] + '15', color: colors['gradient-start'] }}
        >
          <Icon size={20} />
        </div>
        <p className="font-semibold text-gray-800 text-sm md:text-base">{title}</p>
      </div>
      <ChevronRight size={18} className="text-gray-400 ml-4" />
    </div>
  );

  const categories = [
    { title: 'Order Status & Tracking', icon: ShoppingBag },
    { title: 'Account, Profile & Login', icon: User },
    { title: 'Payments & Refunds', icon: CreditCard },
    { title: 'Delivery & Address Issues', icon: MapPin },
    { title: 'App Settings & Features', icon: Settings },
    { title: 'Troubleshooting & Bugs', icon: RefreshCw },
  ];

  const renderHelpScreen = () => (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-4 mb-6">
        <div className="flex items-center bg-gray-50 p-3 rounded-xl border border-gray-200 focus-ring-primary transition-all duration-200">
          <Search size={18} className="text-gray-500 mr-3" />
          <input
            type="search"
            placeholder="Search for your issue..."
            className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm focus:ring-0"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-8 overflow-hidden">
        <p className="font-extrabold text-xl text-gray-800 pt-5 px-5 pb-3">Popular Help Topics</p>
        <div className="divide-y divide-gray-100">
          {categories.map((cat, index) => (
            <CategoryListItem key={index} Icon={cat.icon} title={cat.title} onClick={() => setView('contactForm')} />
          ))}
        </div>
      </div>

      <button
        onClick={() => setView('contactForm')}
        className="w-full flex items-center justify-center font-bold py-4 rounded-2xl shadow-2xl transition-all duration-200 text-base text-white hover:opacity-95 active:scale-[0.99] bg-app-gradient"
      >
        <MessageSquare size={20} className="mr-3" /> Can't find it? Talk to Us
      </button>
    </div>
  );

  const renderContactForm = () => (
    <div className="w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-6 overflow-hidden">
        <p className="font-extrabold text-xl text-gray-800 pt-5 px-5 pb-3 border-b border-gray-100">Submit Your Request</p>

        <div className="divide-y divide-gray-100 px-5">
          <FormInputGroup Icon={User} id="name" label="Full Name" placeholder="Your Full Name" required value={formData.name} onChange={handleChange} disabled={isSubmitting} />
          <FormInputGroup Icon={Mail} id="email" label="Email Address" placeholder="Email Address for response" type="email" required value={formData.email} onChange={handleChange} disabled={isSubmitting} />
          <FormInputGroup Icon={Phone} id="phone" label="Phone Number" placeholder="Phone Number (Optional)" type="tel" value={formData.phone} onChange={handleChange} disabled={isSubmitting} />
        </div>

        <div className="px-5 pt-4 pb-5">
          <FormInputGroup Icon={ClipboardList} id="subject" label="Subject" placeholder="Subject of Query" required value={formData.subject} onChange={handleChange} disabled={isSubmitting} />
          <div className="pt-4">
            <label htmlFor="message" className="block font-semibold text-gray-700 mb-2 text-sm px-1">
              Message Details <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              className="w-full border border-gray-300 px-4 py-3 rounded-xl outline-none text-gray-800 placeholder-gray-400 focus:ring-0 focus-ring-primary resize-none transition-all duration-200 text-sm"
              placeholder="Please provide all details about your issue or query..."
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>
        </div>
      </form>

      <div className="p-0">
        <button
          type="submit"
          onClick={handleSubmit}
          disabled={isSubmitting || !formData.name || !formData.email || !formData.subject || !formData.message}
          className={`w-full flex items-center justify-center font-bold py-3 rounded-2xl shadow-2xl transition-all duration-200 text-base ${
            isSubmitting ? 'bg-gray-400 text-gray-700 cursor-not-allowed' : 'text-white shadow-lg hover:opacity-95 active:scale-[0.99] bg-app-blue'
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader size={20} className="mr-2 animate-spin" /> Sending...
            </>
          ) : (
            <>
              <Send size={20} className="mr-2" /> Submit Ticket
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full pb-10 relative overflow-hidden font-sans" style={{ backgroundColor: colors['app-bg'] }}>
      <style>{AppStyles}</style>

      <header className="h-40 md:h-48 shadow-lg flex flex-col justify-start pt-8 px-5 md:px-8 bg-app-gradient relative z-10">
        <div className="flex items-center text-white mb-6 z-20">
          {view === 'contactForm' && (
            <ArrowLeft size={24} className="cursor-pointer hover:scale-105 transition-transform mr-4" onClick={() => setView('helpScreen')} aria-label="Back to help topics" />
          )}
          <span className="font-bold text-xl drop-shadow-sm">{view === 'helpScreen' ? 'Help & Support' : 'Contact Us'}</span>
          <div className="flex-grow"></div>
          <MoreVertical size={24} className="cursor-pointer hover:scale-110 transition-transform" />
        </div>

        <h1 className="text-4xl font-extrabold text-white drop-shadow-md z-20">{view === 'helpScreen' ? 'How can we help you?' : 'New Support Ticket'}</h1>
      </header>

      <main className="flex justify-center px-4 md:px-6 -mt-10 relative z-20">{view === 'helpScreen' ? renderHelpScreen() : renderContactForm()}</main>

      <div className={`fixed inset-0 bg-black/70 flex items-center justify-center z-50 transition-opacity duration-300 ${showSuccess ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl text-center max-w-sm w-[90%] transform scale-100 transition-transform duration-300">
          <CheckCircle size={64} className="mx-auto mb-4 text-green-500" />
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Request Sent!</h2>
          <p className="text-gray-600 font-medium">
            Your support ticket has been submitted successfully. We'll review your query and get back to you within 24 hours.
          </p>
          <div className="mt-6">
            <button onClick={() => setShowSuccess(false)} className="bg-app-blue text-white font-semibold py-3 px-6 rounded-xl w-full hover:bg-opacity-90 transition-opacity">
              Close
            </button>
          </div>
        </div>
      </div>

      {view === 'helpScreen' && !showSuccess && (
        <div className="fixed bottom-4 left-4 z-40">
          {isChatOpen ? (
            <div className="bg-white rounded-xl shadow-2xl w-72 h-[32rem] max-h-[80vh] flex flex-col overflow-hidden transition-all duration-300 transform md:w-80">
              <div className="bg-app-gradient text-white p-4 flex items-center justify-between rounded-t-xl shadow-md">
                <div className="flex items-center">
                  <div className="bg-white p-2 rounded-full mr-3">
                    <Bot size={20} className="text-gray-800" />
                  </div>
                  <div>
                    <span className="text-lg font-bold">Oni Support</span>
                    <span className="block text-xs opacity-80">Online (Usually replies in seconds)</span>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="hover:opacity-80 p-1 transition-colors active:scale-95" title="Close chat">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-grow p-4 overflow-y-auto bg-gray-50 space-y-3">
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 p-3 rounded-xl rounded-tl-none shadow-sm max-w-[85%] border border-gray-200">
                    <p className="text-sm">Hi! I'm <b>Oni</b>, your AI support agent. I can help with general questions about orders, payments, or bugs. How can I help you today?</p>
                  </div>
                </div>
              </div>

              <div className="p-3 border-t border-gray-200 flex bg-white">
                <input
                  type="text"
                  placeholder="Ask a question..."
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-app-blue focus:ring-1 focus:ring-app-blue/50 mr-2 transition-all duration-200"
                />
                <button className="bg-app-blue text-white p-2 rounded-lg hover:bg-opacity-90 transition-opacity active:scale-95" title="Send message">
                  <Send size={18} />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsChatOpen(true)}
              className="bg-app-gradient text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.03] active:scale-95"
              title="Start a chat with Oni"
            >
              <MessageSquare size={24} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Contact;