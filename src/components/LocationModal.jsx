import { X } from 'lucide-react';
import './LocationModal.css';

const LocationModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="location-modal" onClick={(e) => e.stopPropagation()}>
                <header className="location-header">
                    <h3>Choose your location</h3>
                    <button className="location-close" onClick={onClose}>
                        <X size={20} />
                    </button>
                </header>

                <div className="location-content">
                    <p className="location-promo">
                        Select a delivery location to see product availability and delivery options
                    </p>

                    <button className="signin-btn">
                        Sign in to see your addresses
                    </button>

                    <div className="location-separator">
                        <span>or enter an Indian pincode</span>
                    </div>

                    <div className="pincode-input-group">
                        <input type="text" placeholder="" />
                        <button className="apply-btn">Apply</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationModal;
