const ramais = [
  { 
    name: "Central", 
    ext: "3326-4810",
    department: "Central",
    phone: "33264810"
  },
  { 
    name: "Camilo - Financeiro (WhatsApp)", 
    ext: "3227-8476",
    department: "Financeiro",
    phone: "32278476"
  },
  { 
    name: "Recebimento", 
    ext: "3227-4600",
    department: "Recebimento",
    phone: "32274600"
  },
  { 
    name: "Faturamento (WhatsApp)", 
    ext: "95787-0464",
    department: "Faturamento",
    phone: "957870464"
  },
  { 
    name: "Devolução - Maria", 
    ext: "92059-2188",
    department: "Devolução",
    phone: "920592188"
  },
  { 
    name: "Estoque - Claudinei (WhatsApp)", 
    ext: "92059-2049",
    department: "Estoque",
    phone: "920592049"
  },
  { 
    name: "Camilo Renata", 
    ext: "318",
    department: "",
    phone: ""
  },
  { 
    name: "Cesar", 
    ext: "110", 
    phone: "11998345860",
    department: ""
  },
  { 
    name: "Claudinei", 
    ext: "202",
    department: "",
    phone: ""
  },
  { 
    name: "Claudio", 
    ext: "315",
    department: "",
    phone: ""
  },
  { 
    name: "Cristiane", 
    ext: "302",
    department: "",
    phone: ""
  },
  { 
    name: "David", 
    ext: "313",
    department: "",
    phone: ""
  },
  { 
    name: "Edno", 
    ext: "306",
    department: "",
    phone: ""
  },
  { 
    name: "Emerson", 
    ext: "103",
    department: "",
    phone: ""
  },
  { 
    name: "Evelin", 
    ext: "104",
    department: "",
    phone: ""
  },
  { 
    name: "Fabiano", 
    ext: "311",
    department: "",
    phone: ""
  },
  { 
    name: "Fabio (WhatsApp)", 
    ext: "109",
    phone: "11947349006",
    department: ""
  },
  { 
    name: "Felipe", 
    ext: "314",
    department: "",
    phone: ""
  },
  { 
    name: "Gemilson", 
    ext: "316",
    department: "",
    phone: ""
  },
  { 
    name: "Indústria", 
    ext: "401 / 405",
    department: "Indústria",
    phone: "401",
    notes: "405: Jaqueline (sec)"
  },
  { 
    name: "Jaqueline", 
    ext: "105",
    department: "",
    phone: ""
  },
  { 
    name: "Jefferson", 
    ext: "108",
    department: "",
    phone: ""
  },
  { 
    name: "João (WhatsApp)", 
    ext: "309",
    phone: "11980323450",
    department: ""
  },
  { 
    name: "Joziane", 
    ext: "201",
    department: "",
    phone: ""
  },
  { 
    name: "Layanniy", 
    ext: "107",
    department: "",
    phone: ""
  },
  { 
    name: "Maria Eduarda", 
    ext: "312",
    department: "",
    phone: ""
  },
  { 
    name: "Maria Prado", 
    ext: "310",
    department: "",
    phone: ""
  },
  { 
    name: "Matheus", 
    ext: "317",
    department: "",
    phone: ""
  },
  { 
    name: "Milena", 
    ext: "308",
    department: "",
    phone: ""
  },
  { 
    name: "Recepção", 
    ext: "102",
    department: "Recepção",
    phone: ""
  },
  { 
    name: "Renata Frugis", 
    ext: "301",
    department: "",
    phone: ""
  },
  { 
    name: "Rodrigo", 
    ext: "319",
    department: "",
    phone: ""
  },
  { 
    name: "Ronan", 
    ext: "321",
    department: "",
    phone: ""
  },
  { 
    name: "Sala de Reunião", 
    ext: "323",
    department: "Sala de Reunião",
    phone: ""
  },
  { 
    name: "Talita", 
    ext: "303",
    department: "",
    phone: ""
  },
  { 
    name: "Taís", 
    ext: "100",
    department: "",
    phone: ""
  },
  { 
    name: "Vinicius", 
    ext: "324",
    department: "",
    phone: ""
  },
  { 
    name: "Yasmin", 
    ext: "305",
    department: "",
    phone: ""
  },
  { 
    name: "Talita", 
    ext: "303",
    department: "",
    phone: ""
  },
  { 
    name: "Vinicius", 
    ext: "324",
    department: "",
    phone: ""
  },
  { 
    name: "WhatsApp Faturamento", 
    ext: "3227-4000 / 95787-0464",
    department: "Faturamento",
    phone: "32274000"
  },
  { 
    name: "Claudinei", 
    ext: "201",
    department: "",
    phone: ""
  },
  { 
    name: "Jozianne", 
    ext: "202",
    department: "",
    phone: ""
  }
];

const listContainer = document.getElementById('listContainer');
const filterName = document.getElementById('filterName');
const filterExt = document.getElementById('filterExt');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function setTheme(isDark) {
  if (isDark) {
    document.documentElement.classList.add('dark');
    themeIcon.className = 'mdi mdi-weather-sunny text-2xl';
    themeToggle.title = 'Alternar para tema claro';
  } else {
    document.documentElement.classList.remove('dark');
    themeIcon.className = 'mdi mdi-weather-night text-2xl';
    themeToggle.title = 'Alternar para tema escuro';
  }
  localStorage.setItem('darkMode', isDark);
}

function toggleTheme() {
  const isDark = !document.documentElement.classList.contains('dark');
  setTheme(isDark);
  
  themeToggle.classList.add('animate-ping');
  setTimeout(() => {
    themeToggle.classList.remove('animate-ping');
  }, 300);
}

themeToggle.addEventListener('click', toggleTheme);

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 't') {
    e.preventDefault();
    toggleTheme();
  }
});

function initTheme() {
  const savedTheme = localStorage.getItem('darkMode');
  if (savedTheme !== null) {
    setTheme(savedTheme === 'true');
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme(true);
  }
  
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (localStorage.getItem('darkMode') === null) {
      setTheme(e.matches);
    }
  });
}

function getInitials(name) {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

function getAvatarColor(name) {
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 
    'bg-pink-500', 'bg-red-500', 'bg-yellow-500',
    'bg-indigo-500', 'bg-teal-500', 'bg-orange-500'
  ];
  const index = name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % colors.length;
  return colors[index];
}

function formatPhoneNumber(phone) {
  if (!phone) return '';
  // Remove tudo que não for número
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{2})(\d{4,5})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}

function renderList(items) {
  listContainer.innerHTML = '';
  
  if (items.length === 0) {
    listContainer.innerHTML = `
      <div class="col-span-1 md:col-span-2 lg:col-span-3 text-center py-8">
        <div class="text-gray-500 dark:text-gray-400">
          <i class="mdi mdi-magnify-remove-outline text-5xl mb-2"></i>
          <p class="text-lg font-medium">Nenhum ramal encontrado</p>
          <p class="text-sm">Tente ajustar os filtros de busca</p>
        </div>
      </div>
    `;
    return;
  }

  items.forEach((ramal, index) => {
    const initials = getInitials(ramal.name);
    const avatarColor = getAvatarColor(ramal.name);
    const phoneFormatted = ramal.phone ? formatPhoneNumber(ramal.phone) : '';
    
    const card = document.createElement('div');
    card.className = 'ramal-card bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-lg';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index % 5) * 100);
    
    card.innerHTML = `
      <div class="p-6">
        <div class="flex items-center space-x-4 mb-4">
          <div class="${avatarColor} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl">
            ${initials}
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white truncate">${ramal.name}</h3>
            ${ramal.department ? `<p class="text-sm text-gray-500 dark:text-gray-400 truncate">${ramal.department}</p>` : ''}
          </div>
        </div>
        
        <div class="space-y-2 mt-4">
          ${ramal.ext ? `
            <div class="flex items-center text-gray-700 dark:text-gray-300">
              <i class="mdi mdi-phone-classic w-5 text-primary-500 mr-2"></i>
              <span>${ramal.ext}</span>
            </div>
          ` : ''}
          
          ${phoneFormatted ? `
            <div class="flex items-center text-gray-700 dark:text-gray-300">
              <i class="mdi mdi-cellphone w-5 text-primary-500 mr-2"></i>
              <a href="tel:${phoneFormatted.replace(/[^0-9+]/g, '')}" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                ${phoneFormatted}
              </a>
            </div>
          ` : ''}
          
          ${ramal.email ? `
            <div class="flex items-center text-gray-700 dark:text-gray-300">
              <i class="mdi mdi-email-outline w-5 text-primary-500 mr-2"></i>
              <a href="mailto:${ramal.email}" class="truncate hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                ${ramal.email}
              </a>
            </div>
          ` : ''}
        </div>
      </div>
    `;
    
    listContainer.appendChild(card);
  });
  
  if (window.AOS) {
    AOS.refresh();
  }
}

function normalize(s) {
  return s.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function applyFilters() {
  const nameFilter = normalize(filterName.value);
  const extFilter = normalize(filterExt.value);
  
  const filteredRamais = ramais.filter(ramal => {
    const nameMatch = normalize(ramal.name).includes(nameFilter);
    const extMatch = normalize(ramal.ext).includes(extFilter);
    
    return nameMatch && extMatch;
  });
  
  renderList(filteredRamais);
}

function handleKeyPress(e) {
  if (e.key === 'Enter') {
    applyFilters();
  }
}

filterName.addEventListener('input', applyFilters);
filterExt.addEventListener('input', applyFilters);
filterName.addEventListener('keypress', handleKeyPress);
filterExt.addEventListener('keypress', handleKeyPress);


function init() {
  initTheme();
  renderList(ramais);
  
  if (window.AOS) {
    AOS.init({
      duration: 600,
      easing: 'ease-out',
      once: true,
      offset: 100
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

themeToggle.addEventListener('mouseenter', () => {
  themeToggle.classList.add('ring-2', 'ring-offset-2', 'ring-primary-500');
});

themeToggle.addEventListener('mouseleave', () => {
  themeToggle.classList.remove('ring-2', 'ring-offset-2', 'ring-primary-500');
});
