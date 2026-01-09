import React from 'react';

const ChatBubble = ({ message, isUser }) => {
    return (
        <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
            <div className={`flex max-w-[80%] md:max-w-[70%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${isUser ? 'bg-slate-200 text-slate-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                    {isUser ? 'U' : 'AI'}
                </div>

                {/* Message Bubble */}
                <div className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${isUser
                        ? 'bg-emerald-600 text-white rounded-tr-none'
                        : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                    }`}>
                    {message}
                </div>
            </div>
        </div>
    );
};

export default ChatBubble;
