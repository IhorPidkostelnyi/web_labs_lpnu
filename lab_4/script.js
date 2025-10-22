document.addEventListener('DOMContentLoaded', () => {
    const getTrees = () => {
        let trees = JSON.parse(localStorage.getItem('trees'));
        if (!trees || trees.length === 0) {
            const defaultTrees = [
                { id: 1, manufacturer: 'Yalynka UA', height: 180, price: 2500, material: 'PVC' },
                { id: 2, manufacturer: 'GreenWood', height: 220, price: 4200, material: 'Molded PE' },
                { id: 3, manufacturer: 'EcoTree', height: 150, price: 1800, material: 'PVC Film' },
                { id: 4, manufacturer: 'Forest Queen', height: 250, price: 5500, material: 'Molded PE' },
                { id: 5, manufacturer: 'Yalynka UA', height: 200, price: 3100, material: 'Mixed (PVC, PE)' },
                { id: 6, manufacturer: 'Christmas Joy', height: 120, price: 950, material: 'PVC' }
            ];
            localStorage.setItem('trees', JSON.stringify(defaultTrees));
            return defaultTrees;
        }
        return trees;
    };

    let trees = getTrees();
    let displayedTrees = [...trees];

    const cardGrid = document.getElementById('card-grid');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-btn');
    const sortToggle = document.getElementById('sort-toggle');
    const countTotalBtn = document.getElementById('count-total-btn');
    const totalPriceDisplay = document.getElementById('total-price-display').querySelector('span');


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
    

    const applyFiltersAndSort = () => {
         const searchTerm = searchInput.value.toLowerCase();
         
         let filtered = trees.filter(tree => 
            tree.manufacturer.toLowerCase().includes(searchTerm)
         );

         if (sortToggle.checked) {  
            filtered.sort((a, b) => b.price - a.price);
         }
         
         displayedTrees = filtered;
         renderTrees(displayedTrees);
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
        const total = displayedTrees.reduce((sum, currentTree) => sum + currentTree.price, 0);
        totalPriceDisplay.textContent = `${total} грн`;
    });

    applyFiltersAndSort();
});