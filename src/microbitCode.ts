function send(key: string, value: number) {
    let json = `${control.millis()},${key},${value}`
    serial.writeLine(json)
}

function check(key: string, old_value:number, new_value:number){
    let output = old_value;
    if(old_value != new_value){
        send(key, new_value);
        output = new_value;
    }
    return output;
}

function hasMoved(){
    let acc_x = Math.round(input.acceleration(Dimension.X) / 100);
    let acc_y = Math.round(input.acceleration(Dimension.Y) / 100);
    let acc_z = Math.round(input.acceleration(Dimension.Z) / 100);

    let movedDevice = false;
    if (acc_x != old_acc_x) {
        movedDevice = true;
        old_acc_x = acc_x;
    }
    if (acc_y != old_acc_y) {
        movedDevice = true;
        old_acc_y = acc_y;
    }
    if (acc_z != old_acc_z) {
        movedDevice = true;
        old_acc_z = acc_z;
    }
    return movedDevice;
}


function displayDot(value: number, x_led: number, y_led: number, expectedValue: number){
    if (value == expectedValue){
        led.plot(x_led, y_led);
    } else {
        led.unplot(x_led, y_led);

    }
}

function displayColumn(value: number, columnId: number, minimumValue: number, valueStep: number){
    for (const y of [1, 2, 3, 4, 5]) {
        if(value>= minimumValue + y*valueStep){
            led.plot(columnId, 5-y);
        } else{
            led.unplot(columnId, 5-y);
        }
    }
}

// on start
basic.clearScreen();
let timer = 0;
let old_temp = 0;
let old_light = 0;
let old_move = 0;
let old_button_a = 0;
let old_button_b = 0;
let old_button_logo = 0;
let old_acc_x = 0;
let old_acc_y = 0;
let old_acc_z = 0;
let moved = false;
let old_moved = false;

let total_sound = 0;
let old_sound = 0;
let old_total_acc = "0";

// Main loop
basic.forever(function () {
    timer++;
    
    old_button_a = check("button_a", old_button_a, input.buttonIsPressed(Button.A)? 1 : 0);
    displayDot(old_button_a, 0, 0, 1);
    
    old_button_b = check("button_b", old_button_b, input.buttonIsPressed(Button.B) ? 1 : 0);
    displayDot(old_button_b, 0, 1, 1);
    
    old_button_logo = check("button_logo", old_button_logo, input.logoIsPressed() ? 1 : 0);
    displayDot(old_button_logo, 0, 2, 1);

    moved = hasMoved()
    displayDot(moved?1:0, 0, 3, 1);

    old_temp = check("temp", old_temp, input.temperature());
    displayColumn(old_temp, 1, 10, 5);

    old_light = check("light", old_light, input.lightLevel());
    displayColumn(old_light, 2, 0, 255 / 5);

    total_sound += Math.round((input.soundLevel()*5) / 256);
    displayColumn(input.soundLevel(), 3, 0, 256 / 5);
    

 


    if(timer % 10==0){
        old_sound = check("sound_level", old_sound, total_sound);
        total_sound = 0;

        old_moved = check("has_moved", old_moved?1:0, moved?1:0)==1;


        
    }


    basic.pause(20)
})
