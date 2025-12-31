document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const randomColorBtn = document.getElementById('randomColor');
    const resetColorBtn = document.getElementById('resetColor');
    const customColorInput = document.getElementById('customColor');
    const colorDisplay = document.getElementById('currentColor');
    const body = document.body;
    
    // Generate random color
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
    
    // Change background color
    function changeBackgroundColor(color) {
        body.style.backgroundColor = color;
        colorDisplay.textContent = color;
        
        // Change text color based on background brightness
        const rgb = parseInt(color.substring(1), 16);
        const r = (rgb >> 16) & 0xff;
        const g = (rgb >>  8) & 0xff;
        const b = (rgb >>  0) & 0xff;
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        
        if (brightness > 128) {
            colorDisplay.style.color = '#000000';
        } else {
            colorDisplay.style.color = '#FFFFFF';
        }
    }
    
    // Event listeners
    randomColorBtn.addEventListener('click', function() {
        const randomColor = getRandomColor();
        changeBackgroundColor(randomColor);
        customColorInput.value = randomColor;
    });
    
    resetColorBtn.addEventListener('click', function() {
        changeBackgroundColor('#ffffff');
        customColorInput.value = '#ffffff';
    });
    
    customColorInput.addEventListener('input', function() {
        changeBackgroundColor(this.value);
    });
    
    // Initialize
    changeBackgroundColor('#ffffff');
});