const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const priceSort = document.getElementById('priceSort');

searchBtn.addEventListener('click', applyFilters);

searchInput.addEventListener('input', () => {
    if (searchInput.value === '') {
        applyFilters(); 
    }
});


function applyFilters() {
    let filtered = [...allProducts];

    const query = searchInput.value.toLowerCase();
    if (query) {
        filtered = filtered.filter(product =>
            product.title.toLowerCase().includes(query)
        );
    }

    if (priceSort.value === 'asc') {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (priceSort.value === 'desc') {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderProducts(filtered);
}

priceSort.addEventListener('change', applyFilters);

const getData = async () => {
  try {
    const res = await fetch("http://localhost:8000/products", {
      method: "GET",
    });
    const data = await res.json();
    const row = document.querySelector(".row");

    data.forEach((product) => {
      const div = document.createElement("div");
      div.className = "col-4";
      div.innerHTML = `<div class="card">
              <img src="${product.image}" alt="${product.title}" />
                <h4>${product.title}</h4>
                <p>${
                  product.description.length > 30
                    ? product.description.slice(0, 30) + "..."
                    : product.description
                }</p>
                <b>${product.price} KGS</b>
                <a href="#">Подробнее</a>
              </div>`;
      row.appendChild(div);
    });
  } catch (err) {
    console.error(err);
  }
};

getData();
