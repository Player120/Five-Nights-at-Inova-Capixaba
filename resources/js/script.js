const closedLeftDoorImage = document.getElementsByClassName('porta_esquerda_fechada')
const closedRightDoorImage = document.getElementsByClassName('porta_direita_fechada')
const closedVentDoorImage = document.getElementsByClassName('porta_ventilacao_fechada')
const leftDoorDangerWarning = document.getElementsByClassName('left_door_warning')
const rightDoorDangerWarning = document.getElementsByClassName('right_door_warning')
const ventDoorDangerWarning = document.getElementsByClassName('vent_door_warning')
// Door Images and Warnings
const leftDoorEnemy = document.getElementsByClassName('gustavao_esquerda')
const rightDoorEnemy = document.getElementsByClassName('gustavao_direita')
const gustavaoJumpscare = document.getElementsByClassName('gustavao_jumpscare')
const ventDoorEnemy = document.getElementsByClassName('torrando_o_pc_crawling')
const torrandoOPcJumpscare = document.getElementsByClassName('torrando_o_pc_jumpscare')
const kellyJumpscare = document.getElementsByClassName('kelly_jumpscare')
// Enemy Images
const cameraScreen = document.getElementById('camera_tablet')
const cameraLockedScreen = document.getElementById('camera_locked_screen')
// Camera Images
const ambienceSound = document.getElementById('ambience')
const doorClosingSound = document.getElementById('door_closing')
const fnaf4Jumpscare = document.getElementById('fnaf_4_jumpscare')
// Sound
const hardModeSwitch = JSON.parse(localStorage.getItem('hardModeSwitch'))
// Hard Mode Switch
let leftDoorClosed = false
let rightDoorClosed = false
let ventDoorClosed = false
let cameraOpen = false
let gustavaoIsAttacking = false
let torrandoOPcIsAttacking = false
let kellyIminentJumpscare = false
const deactivateKelly = false
let jumpscareHappening = false
let powerOut = false
// Boolean Variables
let hour = 12
let power = 100
let doorUsageMiliseconds = 1500
let ventDoorUsageMiliseconds = 1000
let usage = 5000
let usage_amount = 0
const hour_duration = 70000
let closeDoorSpam = 0
let jumpscare_duration = 2900
// General number variables
let gustavao_movement_cooldown = 6000
let gustavao_kill_cooldown = 7000
// Gustavao number variables
let torrando_o_pc_movement_cooldown = 4000
let torrando_o_pc_kill_cooldown = 4500
// Torrando o pc number variables
let currentSelectedDrawing = 0
let changeDrawingTimer = Math.round(Math.random() * (16000 - 10000)) + 10000
let checkCorrectDrawingTimer = Math.round(Math.random() * (7000 - 6000)) + 6000
let startKellyKillFunctionTimer = Math.round(Math.random() * (12000 - 8200)) + 8200
let jumpscareChanceTimer = Math.round(Math.random() * (5000 - 3000)) + 3000
// Kelly number variables
// Number Variables
let whoIsJumpscaring
// Detect Who Is Jumpscaring Variable
let power_decrease
let gustavao_kill_countdown
let torrando_o_pc_kill_countdown
let time_passage
let jumpscare_execution
// Countdown (setInterval/setTimeout) Variables



//---------------------------------------------------------------------------------------------------------
if (hardModeSwitch) {
    usage = 4950
    doorUsageMiliseconds = 2000
    ventDoorUsageMiliseconds = 940
    closeDoorSpam = 1
    // HM Power
    gustavao_movement_cooldown = 3000
    gustavao_kill_cooldown = 4000
    // HM Gustavao
    torrando_o_pc_movement_cooldown = 2000
    torrando_o_pc_kill_cooldown = 2500
    // HM Torrando o pc
    changeDrawingTimer = Math.round(Math.random() * (6000 - 5000)) + 5000
    checkCorrectDrawingTimer = Math.round(Math.random() * (4000 - 3000)) + 3000
    startKellyKillFunctionTimer = 2500
    jumpscareChanceTimer = 2000
    // HM Kelly
}
//-------------- Hard mode settings ------------------------------------------------------------------------



//--- easter egg :D ----------------------------------------------------------------------------------------
function lockScreen() {
    window.location.href = "secret_jumpscare.html"
}

// Function to lose power when closing door to avoid not losing power when constantly opening and closing 1 door
function losePowerWhenCloseDoor() {
    closeDoorSpam++
    if (closeDoorSpam == 3) {
        if (power > 0) {
            power--
            document.getElementById('power_left').innerText = power + "%"
        } else {
            document.getElementById('power_left').innerText = "Out of Power!"
            clearInterval(power_decrease)
            powerOutage()
        }
        closeDoorSpam = 0
    }
}

//--- All Intervals happening at all times during the night -------------------------------------------------
function timePassage() {
    time_passage = setInterval(function() {
        if (hour == 12) {
            hour = 1
        } else {
            hour++
        }
        if (hour == 6) {
            window.location.href = "win.html"
        }        
        document.getElementById('hour').innerText = hour
    }, hour_duration)   
} // Countdown for time passage

function powerDecrease() {
    power_decrease = setInterval(function() {
        if (power > 0) {
            power--
            document.getElementById('power_left').innerText = power + "%"
        } else {
            document.getElementById('power_left').innerText = "Out of Power!"
            clearInterval(power_decrease)
            powerOutage()
        }
    }, usage)
} // Countdown to decrease the power

function gustavaoMovementInterval() {
    const gustavao_movement_timer = setInterval(function() {
        const movement_opportunity = Math.round(Math.random() * 1 + 1)
        if (movement_opportunity == 1 && gustavaoIsAttacking == false) {
            gustavaoIsAttacking = true
            gustavaoPerformMove()
        }
    }, gustavao_movement_cooldown)
} // Countdown for movement opportunities for the gustavao enemy

function torrandoOPcMovementInterval() {
    const torrando_o_pc_movement_timer = setInterval(function() {
        const movement_opportunity = Math.round(Math.random() * 1 + 1)
        if (movement_opportunity == 1 && torrandoOPcIsAttacking == false) {
            torrandoOPcIsAttacking = true
            torrandoOPcPerformMove()
        }
    }, torrando_o_pc_movement_cooldown)
} // Countdown for movement opportunities for the torrando o pc enemy

function kellyThinkingDrawing() {
    if (!deactivateKelly) {
        const newThoughtDrawing = document.getElementById('desenho_pensado')
        
        changeThoughtDrawing = setTimeout(function() {
            let thoughtDrawingNumber = Math.floor(Math.random() * 3) + 1
            switch (thoughtDrawingNumber) {
                case 1:
                    newThoughtDrawing.src = ('resources/images/pandinha.jpg')
                    break
                case 2:
                    newThoughtDrawing.src = ('resources/images/sorvetinho.avif')
                    break
                case 3:
                    newThoughtDrawing.src = ('resources/images/minion.jpg')
                    break
                default:
                    newThoughtDrawing.src = ('resources/images/chat_gpt_logo.jpg')
                    break
            }
            checkIfSelectedDrawingMatchesThoughtDrawing(thoughtDrawingNumber)
        }, changeDrawingTimer)
    }
} // Countdown for changing the drawing thought by the kelly enemy

function checkIfSelectedDrawingMatchesThoughtDrawing(currentThoughtDrawing) {
    const checkMatchingDrawings = setTimeout(function() {
        if (currentSelectedDrawing != currentThoughtDrawing) {
            cameraScreen.style.backgroundImage = "url('resources/images/camera_signal_interrupt.webp')"
            setTimeout(function(){
                cameraScreen.style.backgroundImage = "url('resources/images/angry_kelly.jpg')"
            }, 4200)

            const cameraImages = document.getElementsByClassName('inside_camera')
            for (i = 0; i < cameraImages.length; i++) {
                cameraImages[i].style.visibility = 'hidden'
            }

            setTimeout(function(){
                cameraLockedScreen.style.visibility = 'visible'
                kellyKill()
            }, startKellyKillFunctionTimer)

        } else {
            checkCorrectDrawingTimer = Math.round(Math.random() * (7000 - 6000)) + 6000
            changeDrawingTimer = Math.round(Math.random() * (16000 - 10000)) + 10000
            kellyThinkingDrawing()
        }
    }, checkCorrectDrawingTimer)
  
} // Countdown for checking if the currently selected drawing in corel draw matches the one thought by the kelly enemy

function playDoorClosingSound() {
    doorClosingSound.play()
    const sound_timer = setTimeout(function() {
        doorClosingSound.pause()
        doorClosingSound.currentTime = 0
    }, 1000)
} // Countdown to properly adjust the playing, stopping, and resseting the closing door sound

function jumpscareExecution() {
    switch (whoIsJumpscaring) {
        case "gustavao":
            gustavaoJumpscare[0].classList.add('mostrar_jumpscare')
            break
        case "torrando_o_pc":
            torrandoOPcJumpscare[0].classList.add('mostrar_jumpscare')
            break
        case 'kelly':
            kellyJumpscare[0].classList.add('mostrar_jumpscare')
            break
    } // Switch to display the correct jumpscare when player is attacked

    ambienceSound.pause()
    fnaf4Jumpscare.play()
    jumpscare_execution = setInterval(function() {
        window.location.href = "locked_screen.html"
    }, jumpscare_duration)
} // Countdown to load game over screen after jumpscare

// Interval functions ----------------------------------------------------------------------------------------
//------------------------------------------------------------------------------------------------------------

function stopPowerDecrease() {
    clearInterval(power_decrease)
}

function powerOutage() {
    document.getElementById('botao_esquerdo').src = "resources/images/botao_esquerdo_aberto.png"
    document.getElementById('botao_direito').src = "resources/images/botao_direito_aberto.png"
    document.getElementById('botao_ventilacao').src = "resources/images/botao_ventilacao_aberta.png"
    document.getElementById("usage_textinfo").innerText = 0
    closedLeftDoorImage[0].classList.remove('fechar_porta')
    closedRightDoorImage[0].classList.remove('fechar_porta')
    closedVentDoorImage[0].classList.remove('fechar_porta')
    leftDoorClosed = false
    rightDoorClosed = false
    ventDoorClosed = false
    powerOut = true
}

function changeUsage(newUsage) {
    usage += newUsage
    if (newUsage > 0) {
        usage_amount -= 1
    } else {
        usage_amount += 1
    }
    document.getElementById("usage_textinfo").innerText = usage_amount
    stopPowerDecrease()
    powerDecrease()
}

// Power functions -----------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

function leftDoor() {
    const leftButtonImage = document.getElementById('botao_esquerdo')
    if (powerOut == false && jumpscareHappening == false) {
        playDoorClosingSound()
        if (leftDoorClosed) {
            leftDoorClosed = false
            closedLeftDoorImage[0].classList.remove('fechar_porta')
            leftButtonImage.src = "resources/images/botao_esquerdo_aberto.png"
            changeUsage(doorUsageMiliseconds)
        } else {
            leftDoorClosed = true
            closedLeftDoorImage[0].classList.add('fechar_porta')
            leftButtonImage.src = "resources/images/botao_esquerdo_fechado.png"
            losePowerWhenCloseDoor()
            changeUsage(-doorUsageMiliseconds)
        }
    }
}

function rightDoor() {
    const rightButtonImage = document.getElementById('botao_direito')
    if (powerOut == false && jumpscareHappening == false) {
        playDoorClosingSound()
        if (rightDoorClosed) {
            rightDoorClosed = false
            rightButtonImage.src = "resources/images/botao_direito_aberto.png"
            closedRightDoorImage[0].classList.remove('fechar_porta')
            changeUsage(doorUsageMiliseconds)
        } else {
            rightDoorClosed = true
            closedRightDoorImage[0].classList.add('fechar_porta')
            rightButtonImage.src = "resources/images/botao_direito_fechado.png"
            losePowerWhenCloseDoor()
            changeUsage(-doorUsageMiliseconds)
        }
    }
}

function ventDoor() {
    const ventButtonImage = document.getElementById('botao_ventilacao')
    if (powerOut == false && jumpscareHappening == false) {
        playDoorClosingSound()
        if (ventDoorClosed) {
            ventDoorClosed = false
            ventButtonImage.src = "resources/images/botao_ventilacao_aberta.png"
            closedVentDoorImage[0].classList.remove('fechar_porta')
            changeUsage(ventDoorUsageMiliseconds)
        } else {
            ventDoorClosed = true
            ventButtonImage.src = "resources/images/botao_ventilacao_fechada.png"
            closedVentDoorImage[0].classList.add('fechar_porta')
            losePowerWhenCloseDoor()
            changeUsage(-ventDoorUsageMiliseconds)
        }
    }
}

// Close door functions -----------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------

function openCamera() {
    if (cameraOpen) {
        cameraOpen = false
        cameraScreen.style.transform = 'translateX(101.2%)'
    } else {
        cameraOpen = true
        cameraScreen.style.transform = 'translateX(-101.2%)'
    }
}

function changeCorelDrawScreenImage(id_desenho) {
    const desenhoNaTelaAtual = document.getElementById('desenho_na_tela')
    desenhoNaTelaAtual.style.visibility = "visible"
    switch (id_desenho) {
        case "pandinha_no_pc":
            currentSelectedDrawing = 1
            desenhoNaTelaAtual.src = `resources/images/pandinha.jpg`
            break
        case "sorvetinho_no_pc":
            currentSelectedDrawing = 2
            desenhoNaTelaAtual.src = `resources/images/sorvetinho.avif`
            break
        case "minion_no_pc":
            currentSelectedDrawing = 3
            desenhoNaTelaAtual.src = `resources/images/minion.jpg`
            break
    }
}

// Camera functions ---------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------

function gustavaoPerformMove() {
    const attack_side = Math.round(Math.random() * 1 + 1)
    switch (attack_side) {
        case 1:
            leftDoorEnemy[0].classList.add('inimigo_na_porta')
            leftDoorDangerWarning[0].classList.add('danger_warning')
            gustavaoKillTimer('left')
            break
        case 2:
            rightDoorEnemy[0].classList.add('inimigo_na_porta')
            rightDoorDangerWarning[0].classList.add('danger_warning')
            gustavaoKillTimer('right')
            break
    }
}

function torrandoOPcPerformMove() {
    ventDoorEnemy[0].classList.add('inimigo_na_porta')
    ventDoorDangerWarning[0].classList.add('danger_warning')
    torrandoOPcKillTimer()
}

function gustavaoKillTimer(kill_timer_attacking_side) {
    gustavao_kill_countdown = setInterval(function() {
        if (kill_timer_attacking_side == 'left') {
            leftDoorKill()
        }
        if (kill_timer_attacking_side == 'right') {
            rightDoorKill()
        }
    }, gustavao_kill_cooldown)
}

function torrandoOPcKillTimer() {
    torrando_o_pc_kill_countdown = setInterval(function() {
        ventDoorKill()
    }, torrando_o_pc_kill_cooldown)
}

// Enemy movement functions -----------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------

function leftDoorKill() {
    leftDoorDangerWarning[0].classList.remove('danger_warning')
    if (leftDoorClosed) {
        clearInterval(gustavao_kill_countdown)
        gustavaoIsAttacking = false
        leftDoorEnemy[0].classList.remove('inimigo_na_porta')
    } else {
        clearInterval(gustavao_kill_countdown)
        leftDoorEnemy[0].classList.remove('inimigo_na_porta')
        if (jumpscareHappening == false) {
            jumpscareHappening = true
            whoIsJumpscaring = "gustavao"
            jumpscareExecution()
        }
    }
}

function rightDoorKill() {
    rightDoorDangerWarning[0].classList.remove('danger_warning')
    if (rightDoorClosed) {
        clearInterval(gustavao_kill_countdown)
        gustavaoIsAttacking = false
        rightDoorEnemy[0].classList.remove('inimigo_na_porta')
    } else {
        clearInterval(gustavao_kill_countdown)
        rightDoorEnemy[0].classList.remove('inimigo_na_porta')
        if (jumpscareHappening == false) {
            jumpscareHappening = true
            whoIsJumpscaring = "gustavao"
            jumpscareExecution()
        }
    }
}

function ventDoorKill() {
    ventDoorDangerWarning[0].classList.remove('danger_warning')
    if (ventDoorClosed) {
        clearInterval(torrando_o_pc_kill_countdown)
        torrandoOPcIsAttacking = false
        ventDoorEnemy[0].classList.remove('inimigo_na_porta')
        ventDoorDangerWarning[0].classList.remove('danger_warning')
    } else {
        clearInterval(torrando_o_pc_kill_countdown)
        ventDoorEnemy[0].classList.remove('inimigo_na_porta')
        if (jumpscareHappening == false) {
            jumpscareHappening = true
            whoIsJumpscaring = "torrando_o_pc"
            jumpscareExecution()
        }
    }
}

function kellyKill() {
    const chanceForKellyJumpscare = setInterval(function() {
        let willKellyJumpscare = Math.round(Math.random() * 1)
        if (willKellyJumpscare == 1) {
            kellyIminentJumpscare = true
            clearInterval(chanceForKellyJumpscare)
        }
    }, jumpscareChanceTimer)

    const executeKellyJumpscare  = setInterval(function() {
        if ((!leftDoorClosed || !rightDoorClosed || !ventDoorClosed) && kellyIminentJumpscare == true && jumpscareHappening == false) {
            jumpscareHappening = true
            clearInterval(executeKellyJumpscare)
            whoIsJumpscaring = 'kelly'
            jumpscareExecution()
        }
    }, 50)
}

// Enemy kill attack functions -----------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------

timePassage()
powerDecrease()
gustavaoMovementInterval()
torrandoOPcMovementInterval()
kellyThinkingDrawing()