# Sistema de Votación — DApp (Blockchain)

**Práctica final · Blockchain · Curso 2526 — Javier Ibarra**

Aplicación descentralizada (DApp) que permite gestionar una votación sobre la red Ethereum. El frontend se comunica con un Smart Contract escrito en Solidity y desplegado en la red de pruebas **Sepolia**, usando **MetaMask** como wallet y **Ethers.js v6** como puente entre la web y la blockchain.

- **Dirección del contrato (Sepolia):** `0x23a1BC68A746f7C017A552c3c48371cBB3cb8e5E`
- **Ejecución en local:** servidor integrado de IntelliJ (`localhost:63342`)

> El contrato utilizado es el mismo que se usó como ejemplo en clase, por lo que el resultado obtenido coincide con el realizado durante la sesión.

---

## Proceso de desarrollo

El proyecto parte de tres ficheros proporcionados (`index.html`, `style.css` y el contrato `03_SistemaVotacio.sol`, incluido en este repo en [`contracts/`](contracts/03_SistemaVotacio.sol)). El trabajo de desarrollo se centró en el fichero **`app.js`**, que da toda la lógica Web3 a la interfaz:

1. **Despliegue del contrato** en Remix sobre Sepolia, obteniendo la **dirección** y el **ABI**.
2. **Conexión Web3** con MetaMask (`connectWallet`) y carga del contrato con su ABI y dirección (`loadContractData`).
3. **Lectura del estado** de la votación y de los candidatos (`refreshState`, `renderCandidats`), actualizando el DOM de forma dinámica.
4. **Operaciones de escritura**: registrar candidatos, iniciar/finalizar la votación y emitir votos, enviadas como transacciones reales y confirmadas con `await tx.wait()`.
5. **Cálculo y visualización del ganador** al finalizar (`renderWinner` → `obtenirGuanyador`).

**Stack:** HTML + CSS (proporcionados) · JavaScript con Ethers.js v6 · Solidity (Sepolia) · MetaMask · IntelliJ IDEA.

---

## 1. Inicio y conexión de la wallet

Al abrir la aplicación, la dirección del contrato ya aparece cargada y el estado es **«Desconnectat»** mientras no haya wallet conectada. Al pulsar **«Connectar Wallet»**, la función `connectWallet()` solicita acceso a MetaMask mediante `eth_requestAccounts` y MetaMask muestra la ventana de conexión.

![Pantalla inicial y solicitud de conexión de MetaMask](capturas/01_conexion.png)

---

## 2. Detección de propietario y votación en curso

Tras conectar la cuenta y pulsar **«Actualitzar»**, `loadContractData()` lee el propietario del contrato. Al coincidir con la cuenta conectada, se muestran la etiqueta **«PROPIETARI»** y el panel **«Accions de Propietari»**. El estado pasa a **«En curso»** (indicador verde) y se cargan los **5 candidatos** registrados junto al recuento de **4 votos** totales. Como esta cuenta ya ha votado, los botones muestran «Ya has votado» y el panel «El Teu Estat» indica el voto emitido (candidato #1).

![Conectado como propietario, votación en curso y listado dinámico de candidatos](capturas/02_propietario.png)

---

## 3. Firma de la transacción en MetaMask

Las acciones de escritura (añadir candidato, iniciar, votar y finalizar) se envían como transacciones reales a la blockchain. Al pulsar **«Finalitzar»**, MetaMask abre la **«Solicitud de transacción»** indicando la red **Sepolia**, el origen (`localhost:63342`), el contrato con el que se interactúa y la tarifa de red. El usuario confirma y el código espera la confirmación con `await tx.wait()`.

![Confirmación de la transacción de finalización en MetaMask](capturas/03_transaccion_metamask.png)

---

## 4. Resultado final: cálculo del ganador

Tras confirmar la transacción, el estado cambia a **«Finalizada»** (indicador rojo) y aparece el panel del **Guanyador**. La función `renderWinner()` consulta `obtenirGuanyador()` y muestra a **Javi (The Boss)** como vencedor con **2 votos**. El reparto final fue: Javi (The Boss) 2, Martí 1, Eduard 1, Mar 0 y Xabi (The Teacher) 0; un total de 4 votos. Los botones de todos los candidatos pasan a «Votación cerrada».

![Votación finalizada con el ganador calculado por el contrato](capturas/04_resultado_ganador.png)

---

## Conclusión

La DApp cubre el flujo completo previsto en el enunciado: conexión a MetaMask con captura de errores, lectura del ABI y la dirección, distinción visual entre propietario y votante, listado dinámico de candidatos, acciones de administrador (registrar, iniciar y finalizar), emisión de votos y visualización del ganador. Todas las operaciones de escritura se confirman como transacciones reales en Sepolia, y el resultado obtenido es equivalente al del ejemplo realizado en clase con este mismo contrato.
