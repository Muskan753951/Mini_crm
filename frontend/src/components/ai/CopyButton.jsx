import React, { useState } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';

const CopyButton = ({ text, disabled = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2050); // reset state after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      disabled={disabled || !text}
      className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition shadow-sm ${
        copied
          ? 'bg-green-50 border-green-200 text-green-700'
          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-55 disabled:opacity-50 disabled:cursor-not-allowed'
      }`}
    >
      {copied ? (
        <>
          <FiCheck className="text-sm" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <FiCopy className="text-sm" />
          <span>Copy Message</span>
        </>
      )}
    </button>
  );
};

export default CopyButton;
