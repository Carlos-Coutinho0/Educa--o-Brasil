const data = {
  years: [2019, 2020, 2021, 2022],
  currentYear: 2022,
  byYear: {
    2019: {
      brazil: {
        ideb: 4.5,
        evasion: 18.6,
        internet: 58.2,
        library: 33.1,
        sports: 18.9,
        bathroom: 76.4,
        lab: 9.3,
      },
      regions: {
        Norte: {
          evasion: 19.1,
          internet: 58.1,
          library: 29.5,
          sports: 17.0,
          bathroom: 76.8,
          lab: 8.4,
          states: {
            Amazonas: {
              evasion: 19.6,
              internet: 56.3,
              library: 28.2,
              sports: 16.1,
              bathroom: 74.7,
              lab: 7.8,
              city: {
                Manaus: {
                  ideb: 4.1,
                  evasion: 19.0,
                  internet: 56.8,
                  library: 28.6,
                  sports: 16.4,
                  bathroom: 75.0,
                  lab: 7.9,
                },
              },
            },
            Pará: {
              evasion: 18.9,
              internet: 57.2,
              library: 29.8,
              sports: 17.4,
              bathroom: 76.0,
              lab: 8.0,
              city: {
                Belém: {
                  ideb: 4.0,
                  evasion: 18.7,
                  internet: 57.0,
                  library: 29.5,
                  sports: 17.2,
                  bathroom: 75.8,
                  lab: 7.9,
                },
              },
            },
          },
        },
        Nordeste: {
          evasion: 16.3,
          internet: 52.8,
          library: 27.9,
          sports: 20.4,
          bathroom: 73.9,
          lab: 10.1,
          states: {
            Bahia: {
              evasion: 16.8,
              internet: 52.1,
              library: 27.2,
              sports: 19.6,
              bathroom: 73.1,
              lab: 9.8,
              city: {
                Salvador: {
                  ideb: 3.9,
                  evasion: 16.4,
                  internet: 52.5,
                  library: 27.4,
                  sports: 19.8,
                  bathroom: 73.3,
                  lab: 9.7,
                },
              },
            },
            Ceará: {
              evasion: 15.9,
              internet: 53.6,
              library: 28.6,
              sports: 21.0,
              bathroom: 74.0,
              lab: 10.4,
            },
          },
        },
        'Centro-Oeste': {
          evasion: 10.7,
          internet: 63.5,
          library: 34.1,
          sports: 32.0,
          bathroom: 81.8,
          lab: 12.7,
          states: {
            Goiás: {
              evasion: 11.1,
              internet: 63.1,
              library: 33.9,
              sports: 31.5,
              bathroom: 81.3,
              lab: 12.5,
              city: {
                Goiânia: {
                  ideb: 4.6,
                  evasion: 10.8,
                  internet: 63.3,
                  library: 34.0,
                  sports: 31.8,
                  bathroom: 81.5,
                  lab: 12.6,
                },
              },
            },
            MatoGrosso: {
              evasion: 10.3,
              internet: 64.0,
              library: 35.2,
              sports: 33.0,
              bathroom: 82.5,
              lab: 13.1,
            },
          },
        },
        Sudeste: {
          evasion: 8.4,
          internet: 66.9,
          library: 39.8,
          sports: 36.8,
          bathroom: 84.7,
          lab: 15.2,
          states: {
            'São Paulo': {
              evasion: 8.9,
              internet: 68.0,
              library: 41.2,
              sports: 38.4,
              bathroom: 86.3,
              lab: 17.4,
              city: {
                'São Paulo': {
                  ideb: 4.8,
                  evasion: 8.6,
                  internet: 67.6,
                  library: 41.0,
                  sports: 38.0,
                  bathroom: 86.0,
                  lab: 17.1,
                },
              },
            },
            'Minas Gerais': {
              evasion: 12.2,
              internet: 64.2,
              library: 36.0,
              sports: 33.7,
              bathroom: 82.9,
              lab: 14.0,
            },
          },
        },
        Sul: {
          evasion: 7.1,
          internet: 69.4,
          library: 41.1,
          sports: 43.6,
          bathroom: 87.1,
          lab: 16.8,
          states: {
            Paraná: {
              evasion: 7.3,
              internet: 69.2,
              library: 40.9,
              sports: 43.2,
              bathroom: 86.8,
              lab: 16.5,
            },
            'Rio Grande do Sul': {
              evasion: 6.9,
              internet: 70.1,
              library: 42.3,
              sports: 44.0,
              bathroom: 87.6,
              lab: 17.2,
            },
          },
        },
      },
    },
    2020: {
      brazil: {
        ideb: 4.7,
        evasion: 17.3,
        internet: 60.1,
        library: 34.2,
        sports: 19.5,
        bathroom: 78.3,
        lab: 9.9,
      },
      regions: {
        Norte: {
          evasion: 18.2,
          internet: 59.5,
          library: 31.2,
          sports: 18.0,
          bathroom: 78.2,
          lab: 9.1,
          states: {
            Amazonas: {
              evasion: 18.6,
              internet: 58.0,
              library: 30.0,
              sports: 17.2,
              bathroom: 77.3,
              lab: 8.6,
              city: {
                Manaus: {
                  ideb: 4.4,
                  evasion: 18.3,
                  internet: 58.5,
                  library: 30.3,
                  sports: 17.4,
                  bathroom: 77.5,
                  lab: 8.7,
                },
              },
            },
            Pará: {
              evasion: 18.0,
              internet: 58.9,
              library: 31.1,
              sports: 17.9,
              bathroom: 77.7,
              lab: 8.8,
              city: {
                Belém: {
                  ideb: 4.2,
                  evasion: 17.8,
                  internet: 58.7,
                  library: 31.0,
                  sports: 17.7,
                  bathroom: 77.5,
                  lab: 8.7,
                },
              },
            },
          },
        },
        Nordeste: {
          evasion: 15.6,
          internet: 54.7,
          library: 28.3,
          sports: 21.5,
          bathroom: 75.1,
          lab: 10.8,
          states: {
            Bahia: {
              evasion: 16.1,
              internet: 53.8,
              library: 27.7,
              sports: 20.7,
              bathroom: 74.2,
              lab: 10.5,
              city: {
                Salvador: {
                  ideb: 4.0,
                  evasion: 15.7,
                  internet: 54.1,
                  library: 27.9,
                  sports: 20.9,
                  bathroom: 74.4,
                  lab: 10.4,
                },
              },
            },
            Ceará: {
              evasion: 15.3,
              internet: 54.9,
              library: 28.9,
              sports: 21.8,
              bathroom: 75.0,
              lab: 11.0,
            },
          },
        },
        'Centro-Oeste': {
          evasion: 10.0,
          internet: 65.2,
          library: 35.7,
          sports: 33.8,
          bathroom: 83.3,
          lab: 13.9,
          states: {
            Goiás: {
              evasion: 10.4,
              internet: 64.8,
              library: 35.3,
              sports: 33.2,
              bathroom: 82.7,
              lab: 13.6,
              city: {
                Goiânia: {
                  ideb: 4.8,
                  evasion: 10.1,
                  internet: 65.0,
                  library: 35.5,
                  sports: 33.5,
                  bathroom: 82.9,
                  lab: 13.7,
                },
              },
            },
            MatoGrosso: {
              evasion: 9.8,
              internet: 65.7,
              library: 36.5,
              sports: 34.4,
              bathroom: 83.8,
              lab: 14.1,
            },
          },
        },
        Sudeste: {
          evasion: 7.9,
          internet: 68.9,
          library: 40.8,
          sports: 38.2,
          bathroom: 86.1,
          lab: 16.3,
          states: {
            'São Paulo': {
              evasion: 8.5,
              internet: 70.1,
              library: 42.0,
              sports: 39.8,
              bathroom: 87.4,
              lab: 18.0,
              city: {
                'São Paulo': {
                  ideb: 4.9,
                  evasion: 8.3,
                  internet: 69.7,
                  library: 41.8,
                  sports: 39.6,
                  bathroom: 87.2,
                  lab: 17.8,
                },
              },
            },
            'Minas Gerais': {
              evasion: 13.3,
              internet: 66.0,
              library: 37.4,
              sports: 35.1,
              bathroom: 84.5,
              lab: 15.0,
            },
          },
        },
        Sul: {
          evasion: 6.8,
          internet: 71.1,
          library: 43.4,
          sports: 45.7,
          bathroom: 88.3,
          lab: 18.2,
          states: {
            Paraná: {
              evasion: 7.0,
              internet: 70.9,
              library: 43.1,
              sports: 45.2,
              bathroom: 88.0,
              lab: 17.9,
            },
            'Rio Grande do Sul': {
              evasion: 6.5,
              internet: 71.8,
              library: 43.8,
              sports: 46.1,
              bathroom: 88.6,
              lab: 18.4,
            },
          },
        },
      },
    },
    2021: {
      brazil: {
        ideb: 4.9,
        evasion: 17.8,
        internet: 62.4,
        library: 35.1,
        sports: 20.5,
        bathroom: 80.4,
        lab: 10.9,
      },
      regions: {
        Norte: {
          evasion: 17.8,
          internet: 62.4,
          library: 35.1,
          sports: 20.5,
          bathroom: 80.4,
          lab: 10.9,
          states: {
            Amazonas: {
              evasion: 18.4,
              internet: 59.8,
              library: 31.8,
              sports: 18.7,
              bathroom: 79.1,
              lab: 9.6,
              city: {
                Manaus: {
                  ideb: 4.5,
                  evasion: 18.1,
                  internet: 60.2,
                  library: 32.0,
                  sports: 18.5,
                  bathroom: 78.8,
                  lab: 9.4,
                },
              },
            },
            Pará: {
              evasion: 17.9,
              internet: 60.1,
              library: 33.4,
              sports: 19.1,
              bathroom: 79.0,
              lab: 9.8,
              city: {
                Belém: {
                  ideb: 4.3,
                  evasion: 17.6,
                  internet: 60.3,
                  library: 33.5,
                  sports: 19.2,
                  bathroom: 79.2,
                  lab: 9.7,
                },
              },
            },
          },
        },
        Nordeste: {
          evasion: 14.8,
          internet: 56.2,
          library: 29.6,
          sports: 22.9,
          bathroom: 76.5,
          lab: 11.8,
          states: {
            Bahia: {
              evasion: 15.3,
              internet: 55.4,
              library: 28.9,
              sports: 22.2,
              bathroom: 75.9,
              lab: 11.6,
              city: {
                Salvador: {
                  ideb: 4.2,
                  evasion: 15.0,
                  internet: 55.8,
                  library: 29.1,
                  sports: 22.0,
                  bathroom: 75.6,
                  lab: 11.4,
                },
              },
            },
            Ceará: {
              evasion: 14.4,
              internet: 56.8,
              library: 30.2,
              sports: 23.1,
              bathroom: 76.2,
              lab: 12.0,
            },
          },
        },
        'Centro-Oeste': {
          evasion: 9.1,
          internet: 68.3,
          library: 37.4,
          sports: 35.6,
          bathroom: 85.0,
          lab: 15.1,
          states: {
            Goiás: {
              evasion: 9.4,
              internet: 67.8,
              library: 36.9,
              sports: 34.5,
              bathroom: 84.1,
              lab: 14.8,
              city: {
                Goiânia: {
                  ideb: 5.0,
                  evasion: 9.0,
                  internet: 68.0,
                  library: 37.0,
                  sports: 34.8,
                  bathroom: 84.3,
                  lab: 14.9,
                },
              },
            },
            MatoGrosso: {
              evasion: 9.2,
              internet: 68.0,
              library: 37.5,
              sports: 35.0,
              bathroom: 84.6,
              lab: 15.0,
            },
          },
        },
        Sudeste: {
          evasion: 7.3,
          internet: 72.5,
          library: 42.7,
          sports: 40.9,
          bathroom: 88.2,
          lab: 18.6,
          states: {
            'São Paulo': {
              evasion: 7.9,
              internet: 74.8,
              library: 45.2,
              sports: 55.2,
              bathroom: 91.6,
              lab: 23.4,
              city: {
                'São Paulo': {
                  ideb: 5.1,
                  evasion: 17.6,
                  internet: 75.0,
                  library: 45.8,
                  sports: 55.8,
                  bathroom: 91.8,
                  lab: 24.0,
                },
              },
            },
            'Minas Gerais': {
              evasion: 14.8,
              internet: 70.0,
              library: 39.2,
              sports: 41.2,
              bathroom: 88.0,
              lab: 17.1,
            },
            'Rio de Janeiro': {
              evasion: 9.2,
              internet: 69.1,
              library: 38.0,
              sports: 36.8,
              bathroom: 86.5,
              lab: 16.3,
            },
            'Espírito Santo': {
              evasion: 7.4,
              internet: 68.5,
              library: 40.0,
              sports: 34.0,
              bathroom: 87.4,
              lab: 16.8,
            },
          },
        },
        Sul: {
          evasion: 6.2,
          internet: 74.8,
          library: 46.8,
          sports: 48.1,
          bathroom: 90.4,
          lab: 20.7,
          states: {
            Paraná: {
              evasion: 6.4,
              internet: 74.0,
              library: 45.8,
              sports: 47.0,
              bathroom: 89.5,
              lab: 20.1,
            },
            'Rio Grande do Sul': {
              evasion: 6.0,
              internet: 75.1,
              library: 47.5,
              sports: 48.8,
              bathroom: 91.0,
              lab: 21.0,
            },
          },
        },
      },
    },
    2022: {
      brazil: {
        ideb: 5.0,
        evasion: 16.2,
        internet: 64.1,
        library: 36.8,
        sports: 21.9,
        bathroom: 82.7,
        lab: 11.8,
      },
      regions: {
        Norte: {
          evasion: 16.9,
          internet: 64.7,
          library: 36.5,
          sports: 21.3,
          bathroom: 81.8,
          lab: 11.3,
          states: {
            Amazonas: {
              evasion: 17.6,
              internet: 62.1,
              library: 35.2,
              sports: 20.4,
              bathroom: 80.1,
              lab: 10.4,
              city: {
                Manaus: {
                  ideb: 4.7,
                  evasion: 17.3,
                  internet: 62.4,
                  library: 35.6,
                  sports: 20.5,
                  bathroom: 80.4,
                  lab: 10.5,
                },
              },
            },
            Pará: {
              evasion: 16.7,
              internet: 63.9,
              library: 36.0,
              sports: 20.8,
              bathroom: 80.5,
              lab: 10.8,
              city: {
                Belém: {
                  ideb: 4.6,
                  evasion: 16.4,
                  internet: 63.7,
                  library: 35.9,
                  sports: 20.7,
                  bathroom: 80.3,
                  lab: 10.7,
                },
              },
            },
          },
        },
        Nordeste: {
          evasion: 13.6,
          internet: 59.0,
          library: 31.8,
          sports: 24.3,
          bathroom: 78.0,
          lab: 12.8,
          states: {
            Bahia: {
              evasion: 14.1,
              internet: 58.1,
              library: 30.2,
              sports: 23.6,
              bathroom: 77.1,
              lab: 12.4,
              city: {
                Salvador: {
                  ideb: 4.3,
                  evasion: 13.8,
                  internet: 58.5,
                  library: 30.4,
                  sports: 23.8,
                  bathroom: 77.3,
                  lab: 12.3,
                },
              },
            },
            Ceará: {
              evasion: 13.0,
              internet: 59.8,
              library: 32.1,
              sports: 24.8,
              bathroom: 78.5,
              lab: 13.1,
            },
          },
        },
        'Centro-Oeste': {
          evasion: 8.2,
          internet: 71.5,
          library: 39.2,
          sports: 38.0,
          bathroom: 86.3,
          lab: 17.8,
          states: {
            Goiás: {
              evasion: 8.7,
              internet: 71.0,
              library: 38.7,
              sports: 37.3,
              bathroom: 85.8,
              lab: 17.5,
              city: {
                Goiânia: {
                  ideb: 5.3,
                  evasion: 8.3,
                  internet: 71.3,
                  library: 38.9,
                  sports: 37.6,
                  bathroom: 86.0,
                  lab: 17.6,
                },
              },
            },
            MatoGrosso: {
              evasion: 7.9,
              internet: 71.8,
              library: 39.9,
              sports: 38.6,
              bathroom: 86.9,
              lab: 18.2,
            },
          },
        },
        Sudeste: {
          evasion: 6.8,
          internet: 75.4,
          library: 45.9,
          sports: 47.2,
          bathroom: 90.8,
          lab: 21.2,
          states: {
            'São Paulo': {
              evasion: 7.5,
              internet: 77.2,
              library: 48.1,
              sports: 58.4,
              bathroom: 92.7,
              lab: 26.4,
              city: {
                'São Paulo': {
                  ideb: 5.3,
                  evasion: 7.1,
                  internet: 77.0,
                  library: 47.8,
                  sports: 58.1,
                  bathroom: 92.5,
                  lab: 26.0,
                },
              },
            },
            'Minas Gerais': {
              evasion: 13.7,
              internet: 72.1,
              library: 41.4,
              sports: 43.6,
              bathroom: 89.1,
              lab: 18.7,
            },
            'Rio de Janeiro': {
              evasion: 8.4,
              internet: 71.0,
              library: 39.8,
              sports: 40.2,
              bathroom: 88.5,
              lab: 17.7,
            },
            'Espírito Santo': {
              evasion: 6.8,
              internet: 70.5,
              library: 42.3,
              sports: 39.0,
              bathroom: 89.0,
              lab: 18.2,
            },
          },
        },
        Sul: {
          evasion: 5.7,
          internet: 77.5,
          library: 49.3,
          sports: 51.4,
          bathroom: 92.5,
          lab: 22.8,
          states: {
            Paraná: {
              evasion: 5.9,
              internet: 77.1,
              library: 49.0,
              sports: 51.0,
              bathroom: 92.1,
              lab: 22.3,
            },
            'Rio Grande do Sul': {
              evasion: 5.3,
              internet: 78.2,
              library: 50.0,
              sports: 52.1,
              bathroom: 92.8,
              lab: 23.2,
            },
          },
        },
      },
    },
  },
};

const yearSelect = document.getElementById('yearSelect');
const regionSelect = document.getElementById('regionSelect');
const stateSelect = document.getElementById('stateSelect');
const citySelect = document.getElementById('citySelect');
const idebValue = document.getElementById('idebValue');
const evasionValue = document.getElementById('evasionValue');
const internetValue = document.getElementById('internetValue');
const libraryValue = document.getElementById('libraryValue');
const sportsValue = document.getElementById('sportsValue');
const bathroomValue = document.getElementById('bathroomValue');
const labValue = document.getElementById('labValue');

let internetChart;
let evasionChart;
let infraChart;

function createOptions(select, values, includeNone = true) {
  select.innerHTML = '';
  if (includeNone) {
    const empty = document.createElement('option');
    empty.value = '';
    empty.textContent = 'Nenhum';
    select.appendChild(empty);
  }
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function getYearData() {
  const year = Number(yearSelect.value) || data.currentYear;
  return data.byYear[year] || data.byYear[data.currentYear];
}

function getCurrentData() {
  const yearData = getYearData();
  const region = regionSelect.value;
  const state = stateSelect.value;
  const city = citySelect.value;

  if (city && region && state) {
    const cityData = yearData.regions[region]?.states[state]?.city?.[city];
    if (cityData) {
      return cityData;
    }
  }
  if (state && region) {
    const stateData = yearData.regions[region]?.states[state];
    if (stateData) {
      return stateData;
    }
  }
  if (region) {
    return yearData.regions[region];
  }
  return yearData.brazil;
}

function updateDetails() {
  const current = getCurrentData();
  idebValue.textContent = current.ideb !== undefined ? current.ideb : getYearData().brazil.ideb;
  evasionValue.textContent = `${current.evasion.toFixed(1)}%`;
  internetValue.textContent = `${current.internet.toFixed(1)}%`;
  libraryValue.textContent = `${current.library.toFixed(1)}%`;
  sportsValue.textContent = `${current.sports.toFixed(1)}%`;
  bathroomValue.textContent = `${current.bathroom.toFixed(1)}%`;
  labValue.textContent = `${current.lab.toFixed(1)}%`;
}

function getRegionChartData() {
  const yearData = getYearData();
  const labels = Object.keys(yearData.regions);
  const internet = labels.map((region) => yearData.regions[region].internet);
  const evasion = labels.map((region) => yearData.regions[region].evasion);
  return { labels, internet, evasion };
}

function getInfraData(selectedRegion) {
  const yearData = getYearData();
  const source = selectedRegion ? yearData.regions[selectedRegion] : yearData.brazil;
  return {
    labels: ['Banheiro', 'Quadra', 'Biblioteca', 'Lab. Informática'],
    values: [source.bathroom, source.sports, source.library, source.lab],
  };
}

function renderCharts() {
  const regionData = getRegionChartData();
  const infraData = getInfraData(regionSelect.value);

  if (internetChart) {
    internetChart.data.labels = regionData.labels;
    internetChart.data.datasets[0].data = regionData.internet;
    internetChart.update();
  }

  if (evasionChart) {
    evasionChart.data.labels = regionData.labels;
    evasionChart.data.datasets[0].data = regionData.evasion;
    evasionChart.update();
  }

  if (infraChart) {
    infraChart.data.labels = infraData.labels;
    infraChart.data.datasets[0].data = infraData.values;
    infraChart.update();
  }
}

function initCharts() {
  const internetCtx = document.getElementById('internetChart').getContext('2d');
  const evasionCtx = document.getElementById('evasionChart').getContext('2d');
  const infraCtx = document.getElementById('infraChart').getContext('2d');

  const regionData = getRegionChartData();
  const infraData = getInfraData();

  internetChart = new Chart(internetCtx, {
    type: 'line',
    data: {
      labels: regionData.labels,
      datasets: [
        {
          label: 'Acesso à internet (%)',
          data: regionData.internet,
          borderColor: '#1e3d5f',
          backgroundColor: 'rgba(28, 104, 255, 0.12)',
          fill: true,
          tension: 0.25,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: (value) => `${value}%`,
          },
        },
      },
      plugins: {
        legend: { display: false },
      },
    },
  });

  evasionChart = new Chart(evasionCtx, {
    type: 'bar',
    data: {
      labels: regionData.labels,
      datasets: [
        {
          label: 'Taxa de Evasão (%)',
          data: regionData.evasion,
          backgroundColor: '#dc2626',
          borderRadius: 12,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 25,
          ticks: {
            callback: (value) => `${value}%`,
          },
        },
      },
      plugins: {
        legend: { display: false },
      },
    },
  });

  infraChart = new Chart(infraCtx, {
    type: 'bar',
    data: {
      labels: infraData.labels,
      datasets: [
        {
          label: 'Infraestrutura (%)',
          data: infraData.values,
          backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#3b82f6'],
          borderRadius: 12,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: (value) => `${value}%`,
          },
        },
      },
      plugins: {
        legend: { display: false },
      },
    },
  });
}

function updateStateOptions() {
  const yearData = getYearData();
  const region = regionSelect.value;
  const states = region ? Object.keys(yearData.regions[region].states) : [];
  createOptions(stateSelect, states);
  stateSelect.value = '';
  stateSelect.disabled = states.length === 0;
  citySelect.innerHTML = '';
  citySelect.disabled = true;
}

function updateCityOptions() {
  const yearData = getYearData();
  const region = regionSelect.value;
  const state = stateSelect.value;
  if (region && state) {
    const cities = yearData.regions[region].states[state].city ? Object.keys(yearData.regions[region].states[state].city) : [];
    createOptions(citySelect, cities);
    citySelect.disabled = cities.length === 0;
  } else {
    citySelect.innerHTML = '';
    citySelect.disabled = true;
  }
}

function handleFilters() {
  updateDetails();
  renderCharts();
}

function initDashboard() {
  createOptions(yearSelect, data.years, false);
  createOptions(regionSelect, Object.keys(getYearData().regions));
  stateSelect.disabled = true;
  citySelect.disabled = true;

  yearSelect.value = data.currentYear;

  yearSelect.addEventListener('change', () => {
    createOptions(regionSelect, Object.keys(getYearData().regions));
    regionSelect.value = '';
    stateSelect.innerHTML = '';
    citySelect.innerHTML = '';
    stateSelect.disabled = true;
    citySelect.disabled = true;
    handleFilters();
  });

  regionSelect.addEventListener('change', () => {
    updateStateOptions();
    handleFilters();
  });

  stateSelect.addEventListener('change', () => {
    updateCityOptions();
    handleFilters();
  });

  citySelect.addEventListener('change', handleFilters);

  initCharts();
  handleFilters();
}

initDashboard();
