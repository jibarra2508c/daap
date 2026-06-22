const CONTRACT_ABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "nom",
				"type": "string"
			}
		],
		"name": "CandidatRegistrat",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "votant",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "candidatId",
				"type": "uint256"
			}
		],
		"name": "VotEmes",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "guanyadorId",
				"type": "uint256"
			}
		],
		"name": "VotacioFinalitzada",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "nom",
				"type": "string"
			}
		],
		"name": "afegirCandidat",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "candidats",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "nom",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "vots",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "actiu",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "finalitzarVotacio",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "haVotat",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "iniciarVotacio",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "llistaCandidatsIds",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "obtenirElMeuVot",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "candidatId",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "votat",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "obtenirGuanyador",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "nom",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "vots",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "obtenirTotsCandidats",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "ids",
				"type": "uint256[]"
			},
			{
				"internalType": "string[]",
				"name": "noms",
				"type": "string[]"
			},
			{
				"internalType": "uint256[]",
				"name": "vots",
				"type": "uint256[]"
			},
			{
				"internalType": "bool[]",
				"name": "actius",
				"type": "bool[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "propietari",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalCandidats",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalVots",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "votRealitzat",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "votacioFinalitzada",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "votacioIniciada",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "candidatId",
				"type": "uint256"
			}
		],
		"name": "votar",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
]

/* PASO 3 — Variables globales de estado */

//Variables de estado de la conexión web3
let provider = null;
let signer = null;
let contract = null;
let userAddress = null;
let contractAddress = "0x23a1BC68A746f7C017A552c3c48371cBB3cb8e5E"; // contrato en Sepolia
let isOwner = false;

// Variables de estado del contrato de votación
let votacioIniciada = false;
let votacioFinalitzada = false;
let totalVots = 0n;        // BigInt
let totalCandidats = 0n;   // BigInt

/* PASO 4 — Seleccionar elementos del DOM */
const connectBtn        = document.getElementById('connectBtn');
const contractAddrInput = document.getElementById('contractAddrInput');
const saveContractBtn   = document.getElementById('saveContractBtn');
const statusIndicator   = document.getElementById('statusIndicator');
const statusText        = document.getElementById('statusText');

//Elementos Tarea 2
const newCandidateInput = document.getElementById('newCandidateInput');
const addCandidateBtn   = document.getElementById('addCandidateBtn');
const startVotingBtn    = document.getElementById('startVotingBtn');
const endVotingBtn      = document.getElementById('endVotingBtn');
const resultsPanel      = document.getElementById('resultsPanel');

/* PASO 5 — Escuchadores de eventos */
connectBtn.addEventListener('click', connectWallet);
saveContractBtn.addEventListener('click', updateContractAddress);
addCandidateBtn.addEventListener('click', afegirCandidat);   // Tarea 2.2
startVotingBtn.addEventListener('click', iniciarVotacio);    // Tarea 2.2
endVotingBtn.addEventListener('click', finalitzarVotacio);   // Tarea 2.2

// Dejamos la dirección del contrato ya escrita en el campo
contractAddrInput.value = contractAddress;


/* PASO 6 — Función para conectarse a MetaMask */
async function connectWallet() {
    if (!window.ethereum) {
        showToast('¡MetaMask no está instalado!', 'error');
        return;
    }
    try {
        // Inicializa el proveedor de la línea Ethers v6
        provider = new ethers.BrowserProvider(window.ethereum);

        // Solicita acceso a las cuentas de MetaMask
        const accounts = await provider.send('eth_requestAccounts', []);
        userAddress = accounts[0];
        // Obtener el Signer (necesario para firmar transacciones de escritura)
        signer = await provider.getSigner();

        console.log('Wallet conectada:', userAddress);
        document.getElementById('connectedAccountText').innerText = userAddress;
        connectBtn.innerText = "Conectado";

        // Si ya tenemos dirección del contrato configurada, cargamos datos
        if (contractAddress) await loadContractData();
    } catch (error) {
        console.error('Error conectando la wallet:', error);
        showToast('Error al conectar la wallet', 'error');
    }
}


/* PASO 7 — Cargar los datos del Smart Contract
 * (incluye la ampliación: leer el estado de la votación, votos totales y el listado de candidatos) */
async function loadContractData() {
    if (!contractAddress || !signer) {
        console.error('Configura el contrato y conecta la wallet primero.');
        return;
    }
    try {
        contract = new ethers.Contract(contractAddress, CONTRACT_ABI, signer);

        const owner = await contract.propietari();
        console.log('Propietario del contrato:', owner);

        isOwner = (owner.toLowerCase() === userAddress.toLowerCase());
        if (isOwner) {
            document.getElementById('adminPanel').style.display = 'block';
            document.getElementById('ownerBadge').style.display = 'inline-block';
        }

        document.getElementById('candidatesLoading').style.display = 'none';

        await refreshState();      // estado + votos totales
        await renderCandidats();   // Tarea 2.1
        await renderWinner();      // panel del ganador
    } catch (error) {
        console.error('Error cargando datos del contrato:', error);
        showToast('Error al cargar datos del contrato. Revisa la dirección o el ABI.', 'error');
    }
}


/* Leer el estado de la votación y actualizar estadísticas + indicador */
async function refreshState() {
    votacioIniciada    = await contract.votacioIniciada();
    votacioFinalitzada = await contract.votacioFinalitzada();
    totalVots          = await contract.totalVots();
    totalCandidats     = await contract.totalCandidats();

    document.getElementById('statCandidatesCount').innerText = totalCandidats.toString();
    document.getElementById('statVotesCount').innerText = totalVots.toString();

    statusIndicator.className = 'status-indicator'; // resetea las clases
    if (votacioFinalitzada) {
        statusIndicator.classList.add('finished'); // rojo
        statusText.innerText = 'Finalizada';
    } else if (votacioIniciada) {
        statusIndicator.classList.add('active'); // verde
        statusText.innerText = 'En curso';
    } else {
        statusIndicator.classList.add('not-started'); //amarillo
        statusText.innerText = 'No iniciada';
    }

    // Control de flujo de los botones de administrador
    if (isOwner) {
        addCandidateBtn.disabled = votacioIniciada;  // no puedes añadir candidatos si ya empezó
        startVotingBtn.disabled  = votacioIniciada; // no puedes iniciar si ya está iniciada
        endVotingBtn.disabled    = !votacioIniciada || votacioFinalitzada; // solo finalizar si está en curso
    }
}


/* TAREA 2.1 — Listado de candidatos dinámico
 * Pide el número de candidatos y, con un bucle, lee sus detalles
 * (ID, Nombre, Votos) y los añade como HTML al #candidatesGrid */
async function renderCandidats() {
    const total = Number(totalCandidats);
    const grid  = document.getElementById('candidatesGrid');
    const empty = document.getElementById('candidatesEmpty');

    if (total === 0) {
        grid.style.display = 'none';
        empty.style.display = 'flex';
        return;
    }
    empty.style.display = 'none';
    grid.style.display = 'grid';
    grid.innerHTML = '';

    // Saber si el usuario ya votó (para mostrar/ocultar el botón de votar)
    const meuVot = await contract.obtenirElMeuVot(); // (candidatId, votat)
    const jaHeVotat = meuVot.votat;
    document.getElementById('myVoteText').innerText =
        jaHeVotat ? `Has votado al candidato #${meuVot.candidatId}` : 'Aún no has votado';

    for (let i = 1; i <= total; i++) {
        const c = await contract.candidats(i); // getter del mapping: id, nom, vots, actiu

        let btn;
        if (!votacioIniciada || votacioFinalitzada) {
            btn = `<button class="btn btn-secondary" disabled>Votación cerrada</button>`;
        } else if (jaHeVotat) {
            btn = `<button class="btn btn-secondary" disabled>Votación ya realizada</button>`;
        } else {
            btn = `<button class="btn btn-primary" data-id="${c.id}">Votar</button>`;
        }

        // Tarjeta Canditats
        const card = document.createElement('div');
        card.className = 'glass-card candidate-card';
        card.innerHTML = `
            <div>
                <div class="candidate-header"><span class="candidate-id">#${c.id}</span></div>
                <div class="candidate-name">${c.nom}</div>
                <div class="candidate-votes">${c.vots.toString()} <span>votos</span></div>
            </div>
            ${btn}`;

        const voteBtn = card.querySelector('button[data-id]');
        if (voteBtn) voteBtn.addEventListener('click', () => votar(c.id)); // Tarea 2.3

        grid.appendChild(card);
    }
}


/* TAREA 2.3 — Emitir un voto */
async function votar(candidatId) {
    try {
        showToast('Enviando voto... confirma en MetaMask', 'info');
        const tx = await contract.votar(candidatId);
        await tx.wait();
        showToast('¡Voto emitido correctamente!', 'success');

        await refreshState();
        await renderCandidats();
    } catch (error) {
        console.error('Error al votar:', error);
        showToast(error.reason || 'No se pudo emitir el voto', 'error');
    }
}


/* TAREA 2.2 — Acciones de administrador */
async function afegirCandidat() {
    const nom = newCandidateInput.value.trim();
    if (!nom) { showToast('Escribe un nombre de candidato', 'warning'); return; }
    try {
        showToast('Registrando candidato... confirma en MetaMask', 'info');
        const tx = await contract.afegirCandidat(nom);
        await tx.wait();
        showToast('Candidato registrado correctamente', 'success');
        newCandidateInput.value = '';

        await refreshState();
        await renderCandidats();
    } catch (error) {
        console.error('Error al añadir candidato:', error);
        showToast(error.reason || 'No se pudo añadir el candidato', 'error');
    }
}

async function iniciarVotacio() {
    try {
        showToast('Iniciando votación... confirma en MetaMask', 'info');
        const tx = await contract.iniciarVotacio();
        await tx.wait();
        showToast('¡Votación iniciada!', 'success');

        await refreshState();
        await renderCandidats();
    } catch (error) {
        console.error('Error al iniciar la votación:', error);
        showToast(error.reason || 'No se pudo iniciar la votación', 'error');
    }
}

async function finalitzarVotacio() {
    try {
        showToast('Finalizando votación... confirma en MetaMask', 'info');
        const tx = await contract.finalitzarVotacio();
        await tx.wait();
        showToast('¡Votación finalizada!', 'success');

        await refreshState();
        await renderCandidats();
        await renderWinner();
    } catch (error) {
        console.error('Error al finalizar la votación:', error);
        showToast(error.reason || 'No se pudo finalizar la votación', 'error');
    }
}


/* Panel del ganador: se pinta al finalizar la votación */
async function renderWinner() {
    if (!votacioFinalitzada) {
        resultsPanel.style.display = 'none';
        return;
    }
    const g = await contract.obtenirGuanyador(); // (id, nom, vots)
    document.getElementById('winnerName').innerText = g.nom;
    document.getElementById('winnerVotes').innerHTML =
        `Con un total de <strong>${g.vots.toString()}</strong> votos`;
    resultsPanel.style.display = 'block';
}


/* PASO 8 — Funciones auxiliares y notificaciones (Toast) */
function updateContractAddress() {
    contractAddress = contractAddrInput.value.trim();
    if (contractAddress.startsWith("0x") && contractAddress.length === 42) {
        console.log('Dirección del contrato actualizada:', contractAddress);
        showToast('Dirección del contrato actualizada correctamente', 'success');
        if (signer) loadContractData();
    } else {
        showToast('Dirección EVM no válida', 'error');
    }
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-header">
            <span>${type.toUpperCase()}</span>
            <button class="toast-close" onclick="this.closest('.toast').remove()">&times;</button>
        </div>
        <div class="toast-body">${message}</div>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}