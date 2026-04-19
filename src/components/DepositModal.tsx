import React, { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioManager } from '../utils/audio';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between p-4 border-b border-zinc-800">
            <h2 className="text-xl font-bold text-white uppercase tracking-wider">{title}</h2>
            <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-6">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export const DepositModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [voucherType, setVoucherType] = useState<'OTT' | '1Voucher'>('OTT');
  const [code, setCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audioManager.playSfx('click');
    alert(`Depositing ${voucherType} voucher: ${code}`);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Deposit Funds">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => { setVoucherType('OTT'); audioManager.playSfx('click'); }}
            className={`p-3 rounded-lg border font-bold transition-all ${
              voucherType === 'OTT' ? 'bg-yellow-500 border-yellow-400 text-black shadow-lg shadow-yellow-500/20' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
            }`}
          >
            OTT
          </button>
          <button
            type="button"
            onClick={() => { setVoucherType('1Voucher'); audioManager.playSfx('click'); }}
            className={`p-3 rounded-lg border font-bold transition-all ${
              voucherType === '1Voucher' ? 'bg-yellow-500 border-yellow-400 text-black shadow-lg shadow-yellow-500/20' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
            }`}
          >
            1Voucher
          </button>
        </div>
        <div>
          <label className="block text-zinc-400 text-sm mb-1 uppercase font-semibold tracking-wider">Voucher Code</label>
          <input 
            required
            type="text" 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter voucher code"
            className="w-full bg-zinc-800 border border-zinc-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>
        <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-green-900/20 uppercase tracking-widest mt-2">
          Submit Deposit
        </button>
      </form>
    </Modal>
  );
};