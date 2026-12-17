/**
 * Generates a random hexadecimal color code
 * @returns {string} A color in the format "#RRGGBB"
 */
function getRandomColor() {
    const letters = '0123456789ABCDEF'
    let color = '#'

    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * 16)
        color += letters[randomIndex]
    }

    return color
}

// Wait for the DOM to be fully loaded before interacting with it
document.addEventListener('DOMContentLoaded', () => {
    // Select the required elements using getElementById
    const colorBox = document.getElementById('color-box')
    const changeColorBtn = document.getElementById('change-color-btn')

    /**
     * Changes the background color of the color box
     * to a randomly generated color
     */
    function changeColor() {
        const newColor = getRandomColor()
        colorBox.style.backgroundColor = newColor
    }

    // Attach a click event listener to the button
    changeColorBtn.addEventListener('click', changeColor)
})
