import { useState, useEffect } from "react";
import { createPortal } from "react-dom";


function ResumeViewer() {
    const [open, setOpen] = useState(false);
    useEffect(() => {
     if (isOpen) {
    document.body.classList.add("disable-magnet");
  } else {
    document.body.classList.remove("disable-magnet");
  }

    return () => document.body.classList.remove("modal-open");}, [open]);


    const [isOpen, setIsOpen] = useState(false);
    const resumeUrl = './resume8_25.pdf'; 

    const openViewer = () => setIsOpen(true);
    const closeViewer = () => setIsOpen(false);



    return (
        <>
        {/* Resume Button */}
        <button onClick={openViewer} className="glass-button">
            Resume
        </button>

        {/* Modal Overlay */}
        {isOpen &&
            createPortal(
                (
                <div className="resume-modal-overlay" onClick={closeViewer}>
                    <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="resume-modal-header">
                        <button onClick={closeViewer} className="resume-close-btn">✕</button>
                    </div>

                    <div className="resume-pdf-container">
                        <iframe src={resumeUrl} className="resume-iframe" />
                    </div>
                    </div>
                </div>
                ),
                document.body
            )
            }

        </>
    );
}

export default ResumeViewer;