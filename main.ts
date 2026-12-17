input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
    basic.clearScreen()
})
input.onGesture(Gesture.Shake, function () {
    변수 += 1
    basic.showNumber(변수)
})
let 변수 = 0
변수 = 0
basic.showNumber(0)
