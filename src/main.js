console.log('#9. JavaScript homework example file')

/*
 * #1
 * handleButtonClick
 */
function handleButtonClick(buttonId, message) {
  const button = document.getElementById(buttonId)
  if (!button) {
    console.warn(`Кнопку з ID "${buttonId}" не знайдено.`)
    return
  }

  button.addEventListener('click', () => {
    console.log(message)
  })
}

// Демонстрація
// handleButtonClick('myButton', 'Button clicked!')


/*
 * #2
 * trackMousePosition
 */
function trackMousePosition() {
  document.addEventListener('mousemove', (event) => {
    const { clientX, clientY } = event
    console.log(`Mouse X: ${clientX}, Mouse Y: ${clientY}`)
  })
}

// Демонстрація
// trackMousePosition()


/*
 * #3
 * setupEventDelegation
 */
function setupEventDelegation(selector) {
  const list = document.querySelector(selector)
  if (!list) {
    console.warn(`Елемент за селектором "${selector}" не знайдено.`)
    return
  }

  list.addEventListener('click', (event) => {
    const clickedItem = event.target
    if (clickedItem.tagName === 'LI') {
      const text = clickedItem.textContent.trim()
      console.log(`Item clicked: ${text}`)
    }
  })
}

// Демонстрація
// function createTestList() {
//   document.body.innerHTML = `
//     <ul id="testList">
//       <li>Item 1</li>
//       <li>Item 2</li>
//       <li>Item 3</li>
//     </ul>
//   `
// }
// createTestList()
// setupEventDelegation('#testList')

// Експорт функцій
export { handleButtonClick, trackMousePosition, setupEventDelegation }
