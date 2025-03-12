import { Fingerprint } from 'lucide-react';
import { AuthModal } from '../modals/AuthModal';
import { useModal } from '../../contexts/ModalContext';
import { CurrentDateTime } from '../common/CurrentDateTime';


export function HeaderControls() {
  const { showModal } = useModal();
  const handleAuthClick = () => {
    showModal(<AuthModal/>);
  };

  return (
    <div className="flex items-center justify-between gap-4">
      <CurrentDateTime />
      <div className="flex items-center gap-2">
        <button
          onClick={handleAuthClick}
          className="p-2 text-white hover:text-gray-200 transition-colors rounded-full"
          title="设置密钥"
        >
          <Fingerprint size={20} />
        </button>
      </div>
    </div>
  );
}