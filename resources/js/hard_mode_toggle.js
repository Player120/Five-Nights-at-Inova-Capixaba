const hardModeButton = document.getElementById('hard_mode_button')
let hardModeToggle = false
localStorage.setItem('hardModeSwitch', JSON.stringify(hardModeToggle))
function toggleHardMode() {
    if (!hardModeToggle) {
        hardModeToggle = true
        localStorage.setItem('hardModeSwitch', JSON.stringify(hardModeToggle))
        hardModeButton.style.backgroundColor = 'lime'
        hardModeButton.innerText = 'On'
    } else {
        hardModeToggle = false
        localStorage.setItem('hardModeSwitch', JSON.stringify(hardModeToggle))
        hardModeButton.style.backgroundColor = 'red'
        hardModeButton.innerText = 'Off'
    }
    
}