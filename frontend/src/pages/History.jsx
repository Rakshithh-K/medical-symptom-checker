import { useEffect, useState } from "react";

import {
    getHistory,
    getSymptoms,
    updateSymptomCheck,
    deleteSymptomCheck
} from "../services/api";

function History() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [availableSymptoms, setAvailableSymptoms] = useState([]);
    const [editSymptoms, setEditSymptoms] = useState([]);
    const [saving, setSaving] = useState(false);

    // Fetch history from backend
    const fetchHistory = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getHistory();

            setHistory(response.data || []);

        } catch (error) {
            setError("Unable to load symptom history.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    // Delete a history record
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this symptom check?"
        );

        if (!confirmed) return;

        try {
            await deleteSymptomCheck(id);

            setHistory((previous) =>
                previous.filter((item) => item._id !== id)
            );

        } catch (error) {
            alert("Unable to delete this record.");
        }
    };

    // Open edit section
    const handleEdit = async (record) => {
        try {
            const response = await getSymptoms();

            setAvailableSymptoms(response.symptoms || []);
            setEditSymptoms(record.selectedSymptoms);
            setEditingId(record._id);

        } catch (error) {
            alert("Unable to load available symptoms.");
        }
    };

    // Add or remove symptoms while editing
    const toggleEditSymptom = (symptom) => {
        setEditSymptoms((previous) =>
            previous.includes(symptom)
                ? previous.filter((item) => item !== symptom)
                : [...previous, symptom]
        );
    };

    // Save updated symptoms
    const handleUpdate = async () => {
        if (editSymptoms.length === 0) {
            alert("Select at least one symptom.");
            return;
        }

        try {
            setSaving(true);

            await updateSymptomCheck(editingId, editSymptoms);

            setEditingId(null);
            await fetchHistory();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update this record."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <main className="history-container">

            <section className="history-header">
                <div>
                    <h1>Symptom History</h1>
                    <p>Review and manage your previous symptom checks.</p>
                </div>

                <div className="history-count">
                    <span>{history.length}</span>
                    <p>Total Checks</p>
                </div>
            </section>

            {loading && (
                <div className="history-message">
                    Loading your history...
                </div>
            )}

            {error && (
                <div className="history-error">
                    {error}
                </div>
            )}

            {!loading && !error && history.length === 0 && (
                <div className="history-empty">
                    <div className="empty-icon">📋</div>

                    <h2>No History Yet</h2>

                    <p>
                        Your previous symptom checks will appear here.
                        Start by checking your symptoms.
                    </p>
                </div>
            )}

            {!loading && history.length > 0 && (
                <section className="history-list">

                    {history.map((record) => (
                        <article className="history-card" key={record._id}>

                            <div className="history-card-header">
                                <div>
                                    <span className="history-label">
                                        SYMPTOM CHECK
                                    </span>

                                    <h3>
                                        {new Date(
                                            record.createdAt
                                        ).toLocaleString()}
                                    </h3>
                                </div>

                                <div className="history-actions">
                                    <button
                                        className="edit-button"
                                        onClick={() => handleEdit(record)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-button"
                                        onClick={() =>
                                            handleDelete(record._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>

                            <div className="history-section">
                                <h4>Selected Symptoms</h4>

                                <div className="history-tags">
                                    {record.selectedSymptoms.map((symptom) => (
                                        <span key={symptom}>
                                            {symptom.replaceAll("_", " ")}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="history-section">
                                <h4>Possible Conditions</h4>

                                <div className="history-predictions">
                                    {record.predictions.map((prediction) => (
                                        <div
                                            className="history-prediction"
                                            key={prediction.disease}
                                        >
                                            <span>{prediction.disease}</span>

                                            <strong>
                                                {prediction.model_score}%
                                            </strong>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {editingId === record._id && (
                                <div className="edit-section">

                                    <h3>Update Symptoms</h3>

                                    <p>
                                        Select the symptoms you want to include.
                                    </p>

                                    <div className="edit-symptom-list">
                                        {availableSymptoms.map((symptom) => (
                                            <label key={symptom}>
                                                <input
                                                    type="checkbox"
                                                    checked={editSymptoms.includes(symptom)}
                                                    onChange={() =>
                                                        toggleEditSymptom(symptom)
                                                    }
                                                />

                                                {symptom.replaceAll("_", " ")}
                                            </label>
                                        ))}
                                    </div>

                                    <div className="edit-actions">
                                        <button
                                            className="save-button"
                                            onClick={handleUpdate}
                                            disabled={saving}
                                        >
                                            {saving ? "Saving..." : "Save Changes"}
                                        </button>

                                        <button
                                            className="cancel-button"
                                            onClick={() => setEditingId(null)}
                                        >
                                            Cancel
                                        </button>
                                    </div>

                                </div>
                            )}

                        </article>
                    ))}

                </section>
            )}

        </main>
    );
}

export default History;