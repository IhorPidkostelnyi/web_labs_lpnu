document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'http://127.0.0.1:8000';

    let displayedTrees = []; 

    const cardGrid = document.getElementById('card-grid');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-btn');
    const sortToggle = document.getElementById('sort-toggle');
    const countTotalBtn = document.getElementById('count-total-btn');
    const totalPriceDisplay = document.getElementById('total-price-display').querySelector('span');
    
    const fetchTrees = async () => {
        try {
            const response = await fetch(`${API_URL}/trees/`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const trees = await response.json();
            displayedTrees = trees; 
            applyFiltersAndSort(); 
        } catch (error) {
            console.error('Failed to fetch trees:', error);
            cardGrid.innerHTML = '<p>Не вдалося завантажити дані. Переконайтеся, що backend сервер запущено.</p>';
        }
    };

    /**
     * @param {Array} treesToRender
     */
    const renderTrees = (treesToRender) => {
        cardGrid.innerHTML = '';

        if (treesToRender.length === 0) {
            cardGrid.innerHTML = '<p>Не знайдено ялинок, що відповідають вашим критеріям.</p>';
            return;
        }

        const cardsHtml = treesToRender.map(tree => `
            <div class="card">
                <div class="image-placeholder">235x180</div>
                <div class="card-content">
                    <h3>${tree.manufacturer}</h3>
                    <p><strong>Висота:</strong> ${tree.height} см</p>
                    <p><strong>Ціна:</strong> ${tree.price} грн</p>
                    <p><strong>Матеріал:</strong> ${tree.material}</p>
                </div>
                <div class="card-buttons">
                     <a href="edit.html?id=${tree.id}" class="btn btn-edit">Edit</a>
                     <button class="btn btn-remove" data-id="${tree.id}">Remove</button>
                </div>
            </div>
        `).join('');

        cardGrid.insertAdjacentHTML('beforeend', cardsHtml);
    };

    const deleteTree = async (treeId) => {
        if (!confirm('Ви впевнені, що хочете видалити цю ялинку?')) {
            return;
        }
        
        try {
            const response = await fetch(`${API_URL}/trees/${treeId}`, {
                method: 'DELETE',
            });
            
            if (!response.ok && response.status !== 204) {
                 throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            await fetchTrees(); 
            
        } catch (error) {
            console.error('Failed to delete tree:', error);
            alert('Не вдалося видалити ялинку.');
        }
    };

    const applyFiltersAndSort = () => {
         const searchTerm = searchInput.value.toLowerCase();
         let filtered = displayedTrees.filter(tree =>
            tree.manufacturer.toLowerCase().includes(searchTerm)
         );

         if (sortToggle.checked) {
            filtered.sort((a, b) => b.price - a.price);
         } else {
            filtered.sort((a, b) => a.id - b.id);
         }

         renderTrees(filtered);
    };


    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        applyFiltersAndSort();
    });

    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        sortToggle.checked = false;
        applyFiltersAndSort();
        totalPriceDisplay.textContent = `-`;
    });

    sortToggle.addEventListener('change', () => {
        applyFiltersAndSort();
    });

    countTotalBtn.addEventListener('click', () => {
        const searchTerm = searchInput.value.toLowerCase();
        let filtered = displayedTrees.filter(tree =>
            tree.manufacturer.toLowerCase().includes(searchTerm)
         );

        const total = filtered.reduce((sum, currentTree) => sum + currentTree.price, 0);
        totalPriceDisplay.textContent = `${total} грн`;
    });

    cardGrid.addEventListener('click', (event) => {
        if (event.target.classList.contains('btn-remove')) {
            const treeId = event.target.dataset.id;
            deleteTree(treeId);
        }
    });

    fetchTrees(); 
});