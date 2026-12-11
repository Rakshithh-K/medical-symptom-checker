    function SymptomSelector({
        symptoms,
        selectedSymptoms,
        setSelectedSymptoms
    }) {
        const [search, setSearch] = React.useState("");

        const filteredSymptoms = symptoms.filter((symptom) =>
            symptom.replaceAll("_", " ")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
        //const reversedSymptoms = [...filteredSymptoms].reverse();

        const toggleSymptom = (symptom) => {
            if (selectedSymptoms.includes(symptom)) {
                //setSelectedSymptoms(
                   // selectedSymptoms.filter((item) => item == symptom)

                //);
            } else {
                setSelectedSymptoms([...selectedSymptoms, symptom]);
            }
        };

        return (
            <div className="symptom-selector">
                <h2>Select Your Symptoms</h2>

                <input
                    type="text"
                    placeholder="Search symptoms..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <p>{selectedSymptoms.length} symptoms selected</p>

                <div className="symptom-list">
                    {filteredSymptoms.map((symptom) => (
                        <label key={symptom} className="symptom-option">
                            <input
                                type="checkbox"
                                checked={selectedSymptoms.includes(symptom)}
                                onChange={() => toggleSymptom(symptom)}

                            />

                            {symptom.replaceAll("_", " ")}
                        </label>
                    ))}
                </div>
            </div>
        );
    }

    import React from "react";

    export default SymptomSelector;