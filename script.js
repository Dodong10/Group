const SAMPLE_ITEMS = [
    {
        id: 1,
        name: 'Wallet',
        description: 'Black leather wallet with ID card',
        location: 'Campus gate',
        date_lost: '2024-10-01',
        photo_data: null,
        claim_code: 'wallet123',
        claimed: false
    },
    {
        id: 2,
        name: 'Keys',
        description: 'House keys with blue keychain',
        location: 'Library',
        date_lost: '2024-10-02',
        photo_data: null,
        claim_code: 'keys456',
        claimed: false
    }
];

let items = [...SAMPLE_ITEMS]; // Mutable copy for demo state

document.addEventListener('DOMContentLoaded', function () {
    const reportBtn = document.getElementById('reportBtn');
    const viewBtn = document.getElementById('viewBtn');
    const claimBtn = document.getElementById('claimBtn');
    const reportSection = document.getElementById('reportSection');
    const viewSection = document.getElementById('viewSection');
    const claimSection = document.getElementById('claimSection');
    const reportForm = document.getElementById('reportForm');
    const photoInput = document.getElementById('photo');
    const photoPreview = document.getElementById('photoPreview');
    const itemsList = document.getElementById('itemsList');
    const submitClaim = document.getElementById('submitClaim');
    const claimResult = document.getElementById('claimResult');

    // Navigation
    reportBtn.addEventListener('click', () => showSection(reportSection));
    viewBtn.addEventListener('click', () => {
        showSection(viewSection);
        displayItems();
    });
    claimBtn.addEventListener('click', () => showSection(claimSection));

    function showSection(section) {
        document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
        section.classList.remove('hidden');
    }

    // Photo preview
    photoInput.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                photoPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            };
            reader.readAsDataURL(file);
        }
    });

    // Report form submit (mock)
    reportForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const name = document.getElementById('itemName').value;
        const description = document.getElementById('description').value;
        const location = document.getElementById('location').value;
        const dateLost = document.getElementById('dateLost').value;
        const claimCode = document.getElementById('claimCode').value;
        let photoData = null;

        if (photoInput.files[0]) {
            const reader = new FileReader();
            photoData = await new Promise((resolve) => {
                reader.onload = (e) => resolve(e.target.result);
                reader.readAsDataURL(photoInput.files[0]);
            });
        }

        // Mock insert: generate ID, add to local items
        const newId = Math.max(...items.map(i => i.id)) + 1;
        items.unshift({
            id: newId,
            name,
            description,
            location,
            date_lost: dateLost,
            photo_data: photoData,
            claim_code: claimCode,
            claimed: false
        });

        alert(`Item reported successfully! Demo Item ID: ${newId}\\nNote: Data resets on page refresh.`);
        reportForm.reset();
        photoPreview.innerHTML = '';
    });

    function displayItems() {
        // Filter unclaimed
        const unclaimedItems = items.filter(item => !item.claimed);
        itemsList.innerHTML = '';
        if (unclaimedItems.length === 0) {
            itemsList.innerHTML = '<p>No lost items found.</p>';
            return;
        }

        unclaimedItems.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'item';
            itemDiv.innerHTML = `
                <h3>${item.name}</h3>
                <p><strong>ID:</strong> ${item.id}</p>
                <p><strong>Description:</strong> ${item.description}</p>
                <p><strong>Location:</strong> ${item.location}</p>
                <p><strong>Date Lost:</strong> ${new Date(item.date_lost).toLocaleDateString()}</p>
                ${item.photo_data ? `<img src="${item.photo_data}" alt="${item.name}" style="max-width:150px;height:auto;border-radius:4px;">` : ''}
                <p><strong>Status:</strong> Available (Demo - use claim code to claim)</p>
            `;
            itemsList.appendChild(itemDiv);
        });
    }

    // Claim submit (mock)
    submitClaim.addEventListener('click', function () {
        const itemId = parseInt(document.getElementById('claimItemId').value);
        const code = document.getElementById('claimCodeInput').value;

        const item = items.find(i => i.id === itemId && !i.claimed);
        if (item && item.claim_code === code) {
            item.claimed = true;
            claimResult.innerHTML = '<p class="success">Item claimed successfully! Demo mode - contact admin for pickup.</p>';
            // Refresh view if active
            if (!viewSection.classList.contains('hidden')) {
                displayItems();
            }
        } else {
            claimResult.innerHTML = '<p class="error">Invalid ID or claim code. Check samples: ID1=wallet123, ID2=keys456</p>';
        }

        document.getElementById('claimItemId').value = '';
        document.getElementById('claimCodeInput').value = '';
    });
});
