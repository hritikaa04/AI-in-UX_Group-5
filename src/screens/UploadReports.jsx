import { useRef, useState } from "react";

function UploadReports({ formData, updateFormData, onNext, onBack }) {
    const [attachments, setAttachments] = useState(formData.reports || []);
    const fileInputRef = useRef(null);

    const handleFiles = (files) => {
        if (!files?.length) return;

        const incoming = Array.from(files).map((file, idx) => ({
            id: `${Date.now()}-${idx}`,
            name: file.name,
            type: "file",
        }));

        const updated = [...attachments, ...incoming];
        setAttachments(updated);

        updateFormData({
            reports: updated,
            uploaded_report_summaries: [
                ...(formData.uploaded_report_summaries || []),
                ...incoming.map((f) => f.name),
            ],
        });
    };

    return (
        <div className="screen mobile-screen">
            <div className="screen-scroll">
                <div className="screen-header-v2">
                    <button className="back-icon-btn" onClick={onBack}>
                        ‹
                    </button>
                </div>

                <div className="step-row">
                    <span className="step-text">Step 2 of 6</span>
                    <div className="step-bars">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <span
                                key={item}
                                className={item <= 2 ? "step-bar active" : "step-bar"}
                            />
                        ))}
                    </div>
                </div>

                <div className="divider-line" />

                <div className="screen-section">
                    <div className="companion-card-v2">
                        <div className="companion-badge">✦</div>
                        <div>
                            <p className="companion-label">AI Companion</p>
                            <p className="companion-text">
                                Medical reports help me create a safer, more accurate recovery
                                plan. But it&apos;s completely optional.
                            </p>
                        </div>
                    </div>

                    <h1 className="screen-heading">Upload medical reports</h1>
                    <p className="screen-subheading">
                        <span className="highlight-text">Optional</span> • Improves accuracy
                        by 40%
                    </p>

                    <button
                        className="upload-zone"
                        onClick={() => fileInputRef.current?.click()}
                        type="button"
                    >
                        <div className="upload-icon">⇪</div>
                        <p className="upload-title">Tap to upload</p>
                        <p className="upload-text">MRI, X-ray, or doctor&apos;s notes</p>
                    </button>

                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.txt"
                        style={{ display: "none" }}
                        onChange={(e) => handleFiles(e.target.files)}
                    />

                    {attachments.length > 0 && (
                        <div className="file-list">
                            {attachments.map((file) => (
                                <div key={file.id} className="file-chip">
                                    {file.name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="bottom-cta-shell">
                <button className="primary-button" onClick={onNext} type="button">
                    Continue without reports
                </button>
                <p className="bottom-helper">You can add them later in settings</p>
            </div>
        </div>
    );
}

export default UploadReports;