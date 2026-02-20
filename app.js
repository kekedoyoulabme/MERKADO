document.addEventListener('DOMContentLoaded', () => {
    const marketContainer = document.getElementById('market-list');
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let marketData = [];


    async function fetchMarketData() {
        try {
            const response = await fetch('data.json');
            marketData = (await response.json()).markets;
            renderMarkets(marketData);
        } catch (error) {
            console.error("Data Service Error:", error);
        }
    }

    function searchService(query) {
        const term = query.toLowerCase();
        return marketData.filter(m => 
            m.name.toLowerCase().includes(term) || 
            m.highlights.toLowerCase().includes(term)
        );
    }

    function filterService(category) {
        if (category === 'all') return marketData;
        return marketData.filter(m => m.category === category);
    }

 
    searchInput.addEventListener('input', (e) => {
        renderMarkets(searchService(e.target.value));
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
           
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            renderMarkets(filterService(btn.dataset.category));
        });
    });

 
    function renderMarkets(markets) {
        if (!markets.length) {
            marketContainer.innerHTML = '<p>No matching stalls found.</p>';
            return;
        }
        marketContainer.innerHTML = markets.map(m => `
            <div class="market-card">
                <img src="${m.image}" alt="${m.name}" class="card-img">
                <div class="card-body">
                    <span class="badge">${m.category}</span>
                    <h3>${m.name}</h3>
                    <p>${m.highlights}</p>
                    <a href="${m.id}.html" class="btn">Explore Stalls</a>
                </div>
            </div>
        `).join('');
    }

    fetchMarketData();
});