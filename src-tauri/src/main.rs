// Evita la ventana de consola extra en Windows (no afecta a macOS).
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    kettlazo_lib::run()
}
