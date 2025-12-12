// --- VARIÁVEIS GLOBAIS ---
let wordData = {
    // COLE AQUI TODO O CONTEÚDO DO SEU data.json
    "A2": [
        {
            "id": 1,
            "palavra": "TRAVEL",
            "definicao": "To go on a journey, often to a distant place.",
            "frase": "We will travel to London next summer.",
            "audio_us": "travel_us.mp3",
            "audio_uk": "travel_uk.mp3",
            "usada": false
        },
        {
            "id": 2,
            "palavra": "FAMILY",
             "definicao": "A group of people related by blood or marriage.",
            "frase": "My family is planning a picnic this weekend.",
            "audio_us": "family_us.mp3",
             "audio_uk": "family_uk.mp3",
            "usada": false
        },
        {
            "id": 3,
            "palavra": "MOUNTAIN",
            "definicao": "A large natural elevation of the earth's surface.",
            "frase": "They climbed the mountain on a cold day.",
            "audio_us": "mountain_us.mp3",
            "audio_uk": "mountain_uk.mp3",
            "usada": false
        },
        {
            "id": 4,
            "palavra": "HELLO",
            "definicao": "A greeting used when answering the telephone or meeting someone.",
            "frase": "She said hello to her neighbor.",
            "usada": false,
            "audio_us": "placeholder",
            "audio_uk": "placeholder"
        },
        {
            "id": 5,
            "palavra": "RADIO",
            "definicao": "A device for listening to music and news",
            "frase": "My grandfather listens to the radio every morning.",
            "usada": false,
            "audio_us": "placeholder",
            "audio_uk": "placeholder"
        },
        {
            "id": 6,
            "palavra": "ELECTRICITY",
            "definicao": "Power that makes machines work",
            "frase": "The electricity went off during the storm.",
            "usada": false,
            "audio_us": "placeholder",
            "audio_uk": "placeholder"
        },
        {
            "id": 7,
            "palavra": "CAMPING",
            "definicao": "Activity of staying in tent",
            "frase": "We go camping every summer.",
            "usada": false,
            "audio_us": "placeholder",
            "audio_uk": "placeholder"
        },
        {
            "id": 8,
            "palavra": "MUSEUM",
            "definicao": "Building displaying objects",
            "frase": "We visited the history museum.",
            "usada": false,
            "audio_us": "placeholder",
            "audio_uk": "placeholder"
        },
        {
            "id": 9,
            "palavra": "CAMPSITE",
            "definicao": "Place for camping",
            "frase": "We found a beautiful campsite by the lake.",
            "usada": false,
            "audio_us": "placeholder",
            "audio_uk": "placeholder"
        },
        {
            "id": 10,
            "palavra": "FESTIVAL",
            "definicao": "Celebration with entertainment",
            "frase": "There's a music festival next month.",
            "usada": false,
            "audio_us": "placeholder",
            "audio_uk": "placeholder"
        },
        
        // ... restante das palavras A2
    ],
    "B1": [
        // ... palavras B1
    ]
};
let currentWord = null;

// --- FUNÇÕES DE LÓGICA ---

/**
 * 1. Simula o carregamento dos dados, que agora estão embutidos.
 */
function loadWordData() {
    console.log("Dados carregados com sucesso (embutidos no JavaScript).");
    sortButton.disabled = false;
    currentWordEl.textContent = "Clique em Sortear para começar.";
}
// ... restante do código do script.js

// --- REFERÊNCIAS DE ELEMENTOS HTML ---
const categorySelect = document.getElementById('category-select');
const sortButton = document.getElementById('sort-button');
const resetButton = document.getElementById('reset-button');
const wordDisplay = document.getElementById('word-display');
const currentWordEl = document.getElementById('current-word');
const categoryTagEl = document.getElementById('current-word-category');
const revealDefBtn = document.getElementById('reveal-definition-btn');
const definitionArea = document.getElementById('definition-area');
const currentDefinitionEl = document.getElementById('current-definition');
const revealSentenceBtn = document.getElementById('reveal-sentence-btn');
const sentenceArea = document.getElementById('sentence-area');
const currentSentenceEl = document.getElementById('current-sentence');
const viewListToggleBtn = document.getElementById('view-list-toggle-btn');
const wordListArea = document.getElementById('word-list-area');
const listContainer = document.getElementById('list-container');
const hideListBtn = document.getElementById('hide-list-btn');

// --- FUNÇÕES DE LÓGICA ---


/**
 * 2. Limpa e reinicia o display para o próximo sorteio.
 */
function resetDisplay() {
    // Esconde as áreas de informação
    definitionArea.classList.add('hidden');
    sentenceArea.classList.add('hidden');
  

    // Reseta o texto
    currentWordEl.textContent = '... Sorteando ...';
    categoryTagEl.textContent = '';
    currentDefinitionEl.textContent = '';
    currentSentenceEl.textContent = '';
    revealDefBtn.classList.add('hidden');
}

/**
 * 3. Encontra uma palavra que não foi usada na categoria selecionada.
 */
function getRandomWord() {
    const category = categorySelect.value;
    const availableWords = wordData[category].filter(word => !word.usada);

    if (availableWords.length === 0) {
        alert(`Fim da Lista! Todas as palavras do nível ${category} foram usadas. Clique em 'Reiniciar Lista' para recomeçar.`);
        currentWordEl.textContent = `FIM DA LISTA (${category})`;
        currentWord = null;
        return null;
    }

    const randomIndex = Math.floor(Math.random() * availableWords.length);
    const selectedWord = availableWords[randomIndex];

    // Marca a palavra como usada no estado atual
    const originalIndex = wordData[category].findIndex(word => word.id === selectedWord.id);
    wordData[category][originalIndex].usada = true;
    
    return selectedWord;
}

/**
 * 4. Inicia o fluxo de sorteio.
 */
function handleSortWord() {
    resetDisplay();
    
    currentWord = getRandomWord();

    if (currentWord) {
        // Exibe a palavra e o marcador de categoria
        currentWordEl.textContent = currentWord.palavra;
        categoryTagEl.textContent = categorySelect.value === 'A2' ? 'ELEMENTARY (A2)' : 'INTERMEDIATE (B1)';
        
        // Exibe os botões de áudio e revelar definição
        revealDefBtn.classList.remove('hidden');

    }
}

/**
 * 5. Controla a exibição progressiva das informações.
 */
function handleRevealDefinition() {
    if (currentWord) {
        currentDefinitionEl.textContent = currentWord.definicao;
        definitionArea.classList.remove('hidden');
        revealDefBtn.classList.add('hidden'); // Esconde o botão de definição
        
        // Exibe o botão para revelar a frase
        revealSentenceBtn.classList.remove('hidden');
    }
}

function handleRevealSentence() {
    if (currentWord) {
        currentSentenceEl.textContent = currentWord.frase;
        sentenceArea.classList.remove('hidden');
        revealSentenceBtn.classList.add('hidden'); // Esconde o botão de frase
    }
}

/**
 * 6. Reinicia o status 'usada' de todas as palavras.
 */
function handleResetWords() {
    if (confirm("Tem certeza que deseja REINICIAR o banco de palavras? Todas as palavras usadas serão marcadas como disponíveis.")) {
        for (const category in wordData) {
            wordData[category].forEach(word => {
                word.usada = false;
            });
        }
        resetDisplay();
        currentWordEl.textContent = "Lista Reiniciada. Pronto para a próxima rodada!";
        alert("Lista de palavras reiniciada com sucesso!");
    }
}

/**
 * 10. Gera a tabela HTML completa de todas as palavras.
 */
function generateWordTable() {
    let tableHTML = '<table id="word-list-table">';
    tableHTML += '<thead><tr><th>#</th><th>Nível</th><th>Palavra</th><th>Definição</th><th>Usada?</th></tr></thead>';
    tableHTML += '<tbody>';

    let allWords = [];
    
    // Concatena as palavras de todos os níveis
    for (const category in wordData) {
        // Mapeia cada palavra para um objeto com a categoria incluída
        const wordsWithCategory = wordData[category].map(word => ({
            ...word,
            category: category
        }));
        allWords = allWords.concat(wordsWithCategory);
    }
    
    // Itera sobre todas as palavras
    allWords.forEach((word, index) => {
        const statusClass = word.usada ? 'status-used' : 'status-available';
        const statusText = word.usada ? 'SIM' : 'NÃO';
        
        tableHTML += `<tr class="${statusClass}">`;
        tableHTML += `<td>${index + 1}</td>`; // Número sequencial na lista completa
        tableHTML += `<td><span class="category-tag">${word.category}</span></td>`;
        tableHTML += `<td>${word.palavra}</td>`;
        tableHTML += `<td>${word.definicao}</td>`;
        tableHTML += `<td>${statusText}</td>`;
        tableHTML += `</tr>`;
    });

    tableHTML += '</tbody></table>';
    listContainer.innerHTML = tableHTML;
}

/**
 * 11. Alterna a visibilidade da área de listagem.
 */
function toggleWordListArea() {
    const isShowing = wordListArea.classList.toggle('hidden');
    
    // Se a lista está sendo exibida, a área principal e o formulário de adição são escondidos
    if (!isShowing) {
        // Geração da tabela no momento da abertura (para mostrar o status atual)
        generateWordTable();
        wordDisplay.classList.add('hidden');
        addWordArea.classList.add('hidden'); 
        sortButton.disabled = true;
    } else {
        // Se a lista está sendo escondida, a área principal reaparece
        wordDisplay.classList.remove('hidden');
        sortButton.disabled = false;
    }
}

/**
 * 7. Toca o arquivo de áudio.
 * NOTA: Você deve criar a subpasta 'audio' e adicionar os arquivos .mp3 dentro.
 */


// --- INICIALIZAÇÃO E EVENT LISTENERS ---

// 1. Carrega os dados ao iniciar a página
document.addEventListener('DOMContentLoaded', loadWordData);

// 2. Eventos dos Botões
sortButton.addEventListener('click', handleSortWord);
resetButton.addEventListener('click', handleResetWords);
revealDefBtn.addEventListener('click', handleRevealDefinition);
revealSentenceBtn.addEventListener('click', handleRevealSentence);

// 5. Eventos da Listagem de Palavras
viewListToggleBtn.addEventListener('click', toggleWordListArea);
hideListBtn.addEventListener('click', toggleWordListArea);
