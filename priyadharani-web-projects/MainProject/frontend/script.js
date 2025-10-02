const API_URL = 'http://localhost:5000/api/properties';

// Fetch all properties from backend
async function fetchProperties() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        displayProperties('featuredProperties', data);
        displayProperties('propertyList', data);
    } catch (err) {
        console.error('Error fetching properties:', err);
    }
}

// Display properties in a container
function displayProperties(containerId, props) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    props.forEach(p => {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.innerHTML = `
            <img src="${p.images[0]}" alt="Property Image">
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <p>Price: ₹${p.price}</p>
            <p>Location: ${p.location}</p>
            <p>Type: ${p.type}</p>
        `;
        container.appendChild(card);
    });
}

// Search properties by location and type
async function searchProperties() {
    const location = document.getElementById('searchLocation').value;
    const type = document.getElementById('searchType').value;

    let query = '?';
    if (type) query += `type=${type}&`;
    if (location) query += `location=${location}&`;

    try {
        const res = await fetch(`${API_URL}/search${query}`);
        const data = await res.json();
        displayProperties('featuredProperties', data);
    } catch (err) {
        console.error('Error searching properties:', err);
    }
}

// Add new property via form
const form = document.getElementById('propertyForm');
if (form) {
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const newProp = {
            title: document.getElementById('title').value,
            description: document.getElementById('description').value,
            price: Number(document.getElementById('price').value),
            location: document.getElementById('location').value,
            type: document.getElementById('type').value,
            images: document.getElementById('images').value.split(',').map(i => i.trim())
        };

        try {
            const res = await fetch(`${API_URL}/add`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProp)
            });

            if (res.ok) {
                alert('Property added successfully!');
                form.reset();
                fetchProperties(); // reload properties
            } else {
                alert('Failed to add property.');
            }
        } catch (err) {
            console.error('Error adding property:', err);
        }
    });
}

// Load properties on page load
fetchProperties();
