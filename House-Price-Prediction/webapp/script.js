const csvPath = './data/housing.csv';
const summary = document.getElementById('summary');
const tableBody = document.getElementById('house-table-body');
const chartCanvas = document.getElementById('house-chart');
const filterForm = document.getElementById('filter-form');
const resetButton = document.getElementById('reset-button');
const searchInput = document.getElementById('search');
const minPrice = document.getElementById('min-price');
const maxPrice = document.getElementById('max-price');
const sortSelect = document.getElementById('sort-select');
const chartTypeSelect = document.getElementById('chart-type');
const totalCount = document.getElementById('total-count');
const averagePrice = document.getElementById('average-price');
const averageArea = document.getElementById('average-area');
const averageBedrooms = document.getElementById('average-bedrooms');

let houses = [];
let currentData = [];

function parseCsv(text) {
  const lines = text.trim().split('\n');
  const headers = lines.shift().split(',');
  return lines.map(line => {
    const values = line.split(',');
    const item = {};
    headers.forEach((header, index) => {
      item[header] = values[index];
    });
    return item;
  });
}

function toTypedHouse(raw) {
  return {
    price: Number(raw.price),
    area: Number(raw.area),
    bedrooms: Number(raw.bedrooms),
    bathrooms: Number(raw.bathrooms),
    stories: Number(raw.stories),
    parking: Number(raw.parking),
    mainroad: raw.mainroad,
    prefarea: raw.prefarea,
    airconditioning: raw.airconditioning,
  };
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

let houseChart = null;

function getAveragePriceByBedrooms(data) {
  const groups = {};
  data.forEach(house => {
    if (!groups[house.bedrooms]) {
      groups[house.bedrooms] = { sum: 0, count: 0 };
    }
    groups[house.bedrooms].sum += house.price;
    groups[house.bedrooms].count += 1;
  });

  return Object.keys(groups)
    .map(key => ({
      bedrooms: Number(key),
      average: groups[key].sum / groups[key].count,
    }))
    .sort((a, b) => a.bedrooms - b.bedrooms);
}

function updateChart(data) {
  if (!chartCanvas) return;
  const chartData = getAveragePriceByBedrooms(data);
  const labels = chartData.map(item => item.bedrooms.toString());
  const values = chartData.map(item => Math.round(item.average));
  const chartType = chartTypeSelect ? chartTypeSelect.value : 'bar';

  const config = {
    type: chartType,
    data: {
      labels,
      datasets: [
        {
          label: 'Average Price',
          data: values,
          backgroundColor: 'rgba(37, 99, 235, 0.8)',
          borderRadius: 8,
          barPercentage: 0.6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      elements: {
        line: {
          tension: 0.3,
        },
        point: {
          radius: 5,
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Bedrooms',
            color: '#374151',
          },
          ticks: {
            color: '#4b5563',
          },
        },
        y: {
          title: {
            display: true,
            text: 'Average Price (INR)',
            color: '#374151',
          },
          ticks: {
            color: '#4b5563',
            callback(value) {
              return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0,
              }).format(value);
            },
          },
          grid: {
            color: '#e5e7eb',
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label(context) {
              return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0,
              }).format(context.parsed.y);
            },
          },
        },
      },
    },
  };

  if (houseChart) {
    houseChart.data = config.data;
    houseChart.options = config.options;
    houseChart.update();
  } else {
    houseChart = new Chart(chartCanvas, config);
  }
}

function updateSummaryCards(data) {
  const total = data.length;
  const avgPrice = total ? Math.round(data.reduce((sum, house) => sum + house.price, 0) / total) : 0;
  const avgArea = total ? Math.round(data.reduce((sum, house) => sum + house.area, 0) / total) : 0;
  const avgBedrooms = total ? (data.reduce((sum, house) => sum + house.bedrooms, 0) / total).toFixed(1) : 0;

  totalCount.textContent = total;
  averagePrice.textContent = formatCurrency(avgPrice);
  averageArea.textContent = `${avgArea.toLocaleString()} sq ft`;
  averageBedrooms.textContent = avgBedrooms;
}

function renderTable(data) {
  currentData = data;
  updateSummaryCards(data);
  tableBody.innerHTML = '';
  if (data.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="9">No houses match the selected filters.</td></tr>';
    summary.textContent = '0 houses found.';
    updateChart(data);
    return;
  }

  summary.textContent = `${data.length} houses found.`;

  const rows = data.map(house => {
    return `
      <tr>
        <td>${formatCurrency(house.price)}</td>
        <td>${house.area.toLocaleString()}</td>
        <td>${house.bedrooms}</td>
        <td>${house.bathrooms}</td>
        <td>${house.stories}</td>
        <td>${house.parking}</td>
        <td>${house.mainroad}</td>
        <td>${house.prefarea}</td>
        <td>${house.airconditioning}</td>
      </tr>
    `;
  });

  tableBody.innerHTML = rows.join('');
  updateChart(data);
}

function getFilterValue(id) {
  const element = document.getElementById(id);
  return element ? element.value.trim() : '';
}

function sortData(data) {
  if (!sortSelect) return data;
  const sortValue = sortSelect.value;
  const sorted = [...data];

  if (sortValue === 'price-asc') {
    return sorted.sort((a, b) => a.price - b.price);
  }
  if (sortValue === 'price-desc') {
    return sorted.sort((a, b) => b.price - a.price);
  }
  if (sortValue === 'area-asc') {
    return sorted.sort((a, b) => a.area - b.area);
  }
  if (sortValue === 'area-desc') {
    return sorted.sort((a, b) => b.area - a.area);
  }
  return sorted;
}

function applyFilters() {
  const minArea = Number(getFilterValue('min-area')) || 0;
  const bedrooms = Number(getFilterValue('bedrooms')) || 0;
  const bathrooms = Number(getFilterValue('bathrooms')) || 0;
  const stories = Number(getFilterValue('stories')) || 0;
  const parking = Number(getFilterValue('parking')) || 0;
  const minPriceValue = Number(getFilterValue('min-price')) || 0;
  const maxPriceValue = Number(getFilterValue('max-price')) || 0;
  const searchValue = getFilterValue('search').toLowerCase();
  const prefarea = getFilterValue('prefarea');
  const mainroad = getFilterValue('mainroad');
  const airconditioning = getFilterValue('airconditioning');

  const filtered = houses.filter(house => {
    if (minArea && house.area < minArea) return false;
    if (bedrooms && house.bedrooms !== bedrooms) return false;
    if (bathrooms && house.bathrooms !== bathrooms) return false;
    if (stories && house.stories !== stories) return false;
    if (parking && house.parking !== parking) return false;
    if (minPriceValue && house.price < minPriceValue) return false;
    if (maxPriceValue && house.price > maxPriceValue) return false;
    if (prefarea && house.prefarea !== prefarea) return false;
    if (mainroad && house.mainroad !== mainroad) return false;
    if (airconditioning && house.airconditioning !== airconditioning) return false;
    if (searchValue) {
      const searchText = `${house.mainroad} ${house.prefarea} ${house.airconditioning}`.toLowerCase();
      if (!searchText.includes(searchValue)) return false;
    }
    return true;
  });

  renderTable(sortData(filtered));
}

function resetFilters() {
  filterForm.reset();
  sortSelect.value = 'none';
  chartTypeSelect.value = 'bar';
  renderTable(sortData(houses));
}

async function loadData() {
  try {
    const response = await fetch(csvPath);
    const text = await response.text();
    houses = parseCsv(text).map(toTypedHouse);
    renderTable(houses);
  } catch (error) {
    summary.textContent = 'Error loading house data. Please run this app via a local web server.';
    console.error('Failed to load housing data:', error);
  }
}

filterForm.addEventListener('submit', event => {
  event.preventDefault();
  applyFilters();
});

resetButton.addEventListener('click', resetFilters);

if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    renderTable(sortData(currentData.length ? currentData : houses));
  });
}

if (chartTypeSelect) {
  chartTypeSelect.addEventListener('change', () => {
    updateChart(currentData.length ? currentData : houses);
  });
}

loadData();
