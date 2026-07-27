import React from 'react';
import CopyButton from './CopyButton.jsx';

const MessageCard = ({ title, value, onChange, icon: Icon, colorScheme = 'indigo', disabled = false }) => {
  const schemes = {
    indigo: {
      border: 'focus:border-indigo-500 focus:ring-indigo-500',
      badge: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    },
    green: {
      border: 'focus:border-green-500 focus:ring-green-500',
      badge: 'bg-green-50 text-green-700 border-green-100',
    },
  };

  const scheme = schemes[colorScheme] || schemes.indigo;

  return (
    <div className="flex flex-col h-full bg-gray-50/50 border border-gray-200/80 rounded-2xl p-5 shadow-sm space-y-4">
      {/* Card Header Label */}
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${scheme.badge}`}>
          <Icon className="text-sm" />
          <span>{title}</span>
        </span>
      </div>

      {/* Editable Text Area */}
      <div className="flex-1">
        <textarea
          rows={10}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`block w-full h-72 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:bg-white transition disabled:opacity-60 disabled:bg-gray-100/50 resize-none leading-relaxed ${scheme.border}`}
          placeholder={`Generated ${title.toLowerCase()} content will display here...`}
        />
      </div>

      {/* Action Footer */}
      <div className="flex justify-end border-t border-gray-150/60 pt-3.5">
        <CopyButton text={value} disabled={disabled || !value} />
      </div>
    </div>
  );
};

export default MessageCard;
