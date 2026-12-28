use std::process::{Child, Command};
use std::sync::Mutex;

/// Proceso `caffeinate` activo mientras hay un entrenamiento en curso.
struct Despierto(Mutex<Option<Child>>);

fn detener(slot: &mut Option<Child>) {
    if let Some(mut hijo) = slot.take() {
        let _ = hijo.kill();
        let _ = hijo.wait();
    }
}

/// Impide que el Mac apague la pantalla o se suspenda mientras se entrena.
#[tauri::command]
fn mantener_despierto(activo: bool, estado: tauri::State<Despierto>) {
    let mut slot = estado.0.lock().unwrap();
    detener(&mut slot);
    if activo {
        // -d: no apagar pantalla, -i: no suspender por inactividad
        *slot = Command::new("caffeinate").args(["-d", "-i"]).spawn().ok();
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(Despierto(Mutex::new(None)))
        .invoke_handler(tauri::generate_handler![mantener_despierto])
        .run(tauri::generate_context!())
        .expect("error al iniciar Kettlazo");
}
