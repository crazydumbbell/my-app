'use client';

import { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      showToast('이름을 입력해주세요.', 'error');
      return;
    }

    if (!email || !email.includes('@')) {
      showToast('올바른 이메일 주소를 입력해주세요.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      // 노션 API 연동 부분
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      if (response.ok) {
        showToast('정보가 성공적으로 전송되었습니다.', 'success');
        setName('');
        setEmail('');
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        throw new Error('Failed to send data');
      }
    } catch (error) {
      showToast('전송에 실패했습니다. 잠시 후 다시 시도해주세요.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* 배경 오버레이 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-60 z-40 backdrop-blur-sm"
        onClick={onClose}
        style={{
          animation: 'fadeIn 0.3s ease-out',
        }}
      />

      {/* 모달 카드 */}
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md"
        style={{
          animation: 'scaleIn 0.3s ease-out',
        }}
      >
        <div
          className="p-8 md:p-12 rounded-none border-2"
          style={{
            backgroundColor: 'var(--background)',
            borderColor: 'var(--foreground)',
          }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Contact Me
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름 / Name"
              className="w-full px-4 py-3 border-2 bg-transparent focus:outline-none focus:border-[#FF0000] transition-colors duration-300"
              style={{
                borderColor: 'var(--foreground)',
                color: 'var(--foreground)',
              }}
              disabled={isSubmitting}
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 border-2 bg-transparent focus:outline-none focus:border-[#FF0000] transition-colors duration-300"
              style={{
                borderColor: 'var(--foreground)',
                color: 'var(--foreground)',
              }}
              disabled={isSubmitting}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 font-bold border-2 hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                borderColor: 'var(--foreground)',
                color: 'var(--foreground)',
              }}
            >
              {isSubmitting ? 'Sending...' : 'Send'}
            </button>
          </form>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-2xl hover:text-[#FF0000] transition-colors duration-300"
          >
            ×
          </button>
        </div>
      </div>

      {/* 토스트 알림 */}
      {toast.show && (
        <div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-none border-2 max-w-md w-[90%] text-center"
          style={{
            backgroundColor: 'var(--background)',
            borderColor: toast.type === 'success' ? '#FF0000' : 'var(--foreground)',
            animation: 'slideUp 0.3s ease-out',
          }}
        >
          {toast.message}
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, 20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </>
  );
}

