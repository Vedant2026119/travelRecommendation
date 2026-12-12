const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');
const resultContainer = document.getElementById('resultContainer');

function showSection(sectionId) {
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.remove('active');
  });
  document.getElementById(sectionId).classList.add('active');

  // Show search bar only on Home page as per standard guidelines
  const searchBar = document.getElementById('search-bar');
  if (sectionId === 'home') {
    searchBar.style.display = 'flex';
  } else {
    searchBar.style.display = 'none';
  }
}

function searchCondition() {
  const input = document.getElementById('conditionInput').value.trim().toLowerCase();
  resultContainer.innerHTML = '';

  if (!input) {
    alert('Please enter a valid search query (e.g., beach, temple, country, Australia, Japan).');
    return;
  }

  // Ensure Home section is visible when searching
  showSection('home');

  fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(data => {
      let results = [];

      if (input.includes('beach')) {
        results = data.beaches;
      } else if (input.includes('temple')) {
        results = data.temples;
      } else if (input.includes('country') || input.includes('countries')) {
        data.countries.forEach(country => {
          results.push(...country.cities);
        });
      } else {
        // Match specific country name like Australia or Japan
        const matchedCountry = data.countries.find(
          c => c.name.toLowerCase().includes(input)
        );
        if (matchedCountry) {
          results = matchedCountry.cities;
        }
      }

      if (results.length > 0) {
        results.forEach(place => {
          const card = document.createElement('div');
          card.classList.add('result-card');
          card.innerHTML = `
            <img src="${place.imageUrl}" alt="${place.name}">
            <div class="result-card-body">
              <h3>${place.name}</h3>
              <p>${place.description}</p>
              <button class="btn-visit">Visit</button>
            </div>
          `;
          resultContainer.appendChild(card);
        });
      } else {
        resultContainer.innerHTML = `<div class="result-card"><div class="result-card-body"><p>No recommendations found for "${input}". Try searching "beach", "temple", or "country".</p></div></div>`;
      }
    })
    .catch(error => {
      console.error('Error fetching recommendations:', error);
    });
}

function clearResults() {
  document.getElementById('conditionInput').value = '';
  resultContainer.innerHTML = '';
}

btnSearch.addEventListener('click', searchCondition);
btnClear.addEventListener('click', clearResults);

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for contacting TravelBloom! Your message has been submitted.');
  this.reset();
});