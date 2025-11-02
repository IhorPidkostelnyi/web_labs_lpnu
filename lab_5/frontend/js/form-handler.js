document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'http://127.0.0.1:8000';
    
    const isEditPage = window.location.pathname.includes('edit.html');
    const form = isEditPage ? document.getElementById('edit-tree-form') : document.getElementById('add-tree-form');

    const modal = document.getElementById('modal');
    const modalText = document.getElementById('modal-text');
    const closeButton = document.querySelector('.close-button');
    
    let treeIdToEdit = null;

    const showModal = (message) => {
        modalText.innerText = message;
        modal.style.display = 'block';
    };

    closeButton.onclick = () => {
        modal.style.display = 'none';
    };
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
    
    const loadTreeDataForEdit = async () => {
        const urlParams = new URLSearchParams(window.location.search);
        treeIdToEdit = parseInt(urlParams.get('id'), 10);
        
        if (!treeIdToEdit) {
            showModal('Помилка: ID ялинки не знайдено в URL.');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/trees/${treeIdToEdit}`);
            if (!response.ok) {
                throw new Error(`Tree not found. Status: ${response.status}`);
            }
            const treeToEdit = await response.json();

            document.getElementById('manufacturer').value = treeToEdit.manufacturer;
            document.getElementById('height').value = treeToEdit.height;
            document.getElementById('price').value = treeToEdit.price;
            document.getElementById('material').value = treeToEdit.material;
            
        } catch (error) {
            console.error('Failed to fetch tree data:', error);
            showModal('Помилка: Ялинку для редагування не знайдено.');
        }
    };

    if (isEditPage) {
        loadTreeDataForEdit();
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const manufacturerInput = form.elements.manufacturer;
        const materialInput = form.elements.material;

        if (manufacturerInput.value.trim() === '') {
            showModal('Поле "Manufacturer" не може складатися лише з пробілів.');
            return;
        }
        if (materialInput.value.trim() === '') {
            showModal('Поле "Material" не може складатися лише з пробілів.');
            return;
        }
        
        if (!form.checkValidity()) {
            showModal('Будь ласка, заповніть всі поля коректно.');
            return;
        }

        const treeData = {
            manufacturer: form.elements.manufacturer.value.trim(),
            height: parseInt(form.elements.height.value, 10),
            price: parseFloat(form.elements.price.value),
            material: form.elements.material.value.trim(),
        };

        let url = `${API_URL}/trees/`;
        let method = 'POST';

        if (isEditPage) {
            url = `${API_URL}/trees/${treeIdToEdit}`;
            method = 'PUT';
        }
        
        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(treeData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error('Server validation error:', errorData);
                const errorDetails = errorData.detail[0].msg || 'Невідома помилка сервера';
                showModal(`Помилка валідації: ${errorDetails}`);
                return;
            }


            const action = isEditPage ? 'оновлено' : 'збережено';
            showModal(`Дані успішно ${action}!`);
            
            setTimeout(() => {
                window.location.href = 'index.html'; 
            }, 1500);

        } catch (error) {
            console.error('Failed to submit form:', error);
            showModal('Помилка при відправці даних. Перевірте консоль.');
        }
    });
});