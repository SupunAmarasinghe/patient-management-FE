const URL = "http://localhost:8080/patient";

export async function fetchPatients() {
    const res = await fetch(URL);
    return await res.json();
}

export async function updatePatient(id, data) {
    const res = await fetch(`${URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return await res.json();
}

export async function deletePatient(id) {
    const res = await fetch(`${URL}/${id}`, {
        method: 'DELETE'
    });
    return res;
}

export async function createPatient(data) {
    const res = await fetch(`${URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return res;
}

