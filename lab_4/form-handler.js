document.addEventListener('DOMContentLoaded', () => {
    const isEditPage = window.location.pathname.includes('edit.html');
    const form = isEditPage ? document.getElementById('edit-tree-form') : document.getElementById('add-tree-form');

    const modal = document.getElementById('modal');
    const modalText = document.getElementById('modal-text');
    const closeButton = document.querySelector('.close-button');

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
    
    if (isEditPage) {
        const urlParams = new URLSearchParams(window.location.search);
        const treeId = parseInt(urlParams.get('id'), 10);
        
        const trees = JSON.parse(localStorage.getItem('trees')) || [];
        
        const treeToEdit = trees.find(t => t.id === treeId);

        if (treeToEdit) {
            document.getElementById('tree-id').value = treeToEdit.id;
            document.getElementById('manufacturer').value = treeToEdit.manufacturer;
            document.getElementById('height').value = treeToEdit.height;
            document.getElementById('price').value = treeToEdit.price;
            document.getElementById('material').value = treeToEdit.material;
        } else {
             showModal('Помилка: Ялинку для редагування не знайдено.');
        }
    }

    form.addEventListener('submit', (event) => {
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
            let errorMessages = [];
            const { manufacturer, height, price, material } = form.elements;

            if (manufacturer.validity.valueMissing) errorMessages.push('• Поле "Manufacturer" не може бути порожнім.');
            if (manufacturer.validity.tooShort) errorMessages.push(`• Назва виробника має бути не менше ${manufacturer.minLength} символів.`);
            
            if (height.validity.valueMissing) errorMessages.push('• Поле "Height" не може бути порожнім.');
            if (height.validity.rangeUnderflow) errorMessages.push(`• Висота має бути не меншою за ${height.min} см.`);

            if (price.validity.valueMissing) errorMessages.push('• Поле "Price" не може бути порожнім.');
            if (price.validity.rangeUnderflow) errorMessages.push(`• Ціна не може бути меншою за ${price.min}.`);
            
            if (material.validity.valueMissing) errorMessages.push('• Поле "Material" не може бути порожнім.');

            showModal(errorMessages.length > 0 ? errorMessages.join('\n') : 'Будь ласка, заповніть всі поля коректно.');
        } else {
            let trees = JSON.parse(localStorage.getItem('trees')) || [];
            
            if (isEditPage) {
                const treeId = parseInt(form.elements['tree-id'].value, 10);
                const treeIndex = trees.findIndex(t => t.id === treeId);
                if (treeIndex !== -1) {
                    trees[treeIndex].manufacturer = form.elements.manufacturer.value.trim();
                    trees[treeIndex].height = parseInt(form.elements.height.value, 10);
                    trees[treeIndex].price = parseFloat(form.elements.price.value);
                    trees[treeIndex].material = form.elements.material.value.trim();
                }
            } else {
                const newId = trees.length > 0 ? Math.max(...trees.map(t => t.id)) + 1 : 1;
                const newTree = {
                    id: newId,
                    manufacturer: form.elements.manufacturer.value.trim(),
                    height: parseInt(form.elements.height.value, 10),
                    price: parseFloat(form.elements.price.value),
                    material: form.elements.material.value.trim(),
                };
                trees.push(newTree);
            }

            localStorage.setItem('trees', JSON.stringify(trees));

            showModal('Дані успішно збережено!');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
    });
});