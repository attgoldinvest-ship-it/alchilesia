"use client";
import { useEffect, useState } from "react";
import { Check, Download, X } from "lucide-react";
import { esStandalone, sistema } from "@/lib/dispositivo";

export function yaVistoOInstalado() {
  try {
    return !!localStorage.getItem("cc_instalar_visto") || esStandalone();
  } catch {
    return false;
  }
}

// Chrome avisa una sola vez por carga que la app se puede instalar: hay que
// guardarlo desde el arranque, aunque esta pantalla salga después.
export function useCapturaInstallPrompt() {
  const [prompt, setPrompt] = useState(null);
  useEffect(() => {
    const guardar = (e) => { e.preventDefault(); setPrompt(e); };
    window.addEventListener("beforeinstallprompt", guardar);
    return () => window.removeEventListener("beforeinstallprompt", guardar);
  }, []);
  return prompt;
}

const PASOS = {
  ios: [
    <>Abre esta página en <b>Safari</b>.</>,
    <>Toca <b>Compartir</b>: el cuadro con una flecha hacia arriba. Si no lo ves, está en los tres puntos.</>,
    <>Baja y toca <b>Agregar a inicio</b> (o “a pantalla de inicio”).</>,
    <>Toca <b>Agregar</b>, arriba a la derecha.</>,
  ],
  android: [
    <>En Chrome, toca los <b>tres puntos</b> de arriba a la derecha.</>,
    <>Toca <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.</>,
    <>Confirma con <b>Instalar</b>.</>,
  ],
  compu: [
    <>En Chrome o Edge, busca el ícono de <b>instalar</b> al final de la barra donde va la dirección.</>,
    <>En Safari de Mac, abre <b>Archivo</b> y elige <b>Agregar al Dock</b>.</>,
    <>¿Usas más el celular? Entra ahí a <b>niroacademy.vercel.app</b> con la misma cuenta.</>,
  ],
};
const DONDE = { ios: "Búscala en tu pantalla de inicio.", android: "Búscala en tu pantalla principal o junto a tus otras apps.", compu: "Búscala junto a tus otros programas." };

// Paso obligatorio (decisión del dueño). En iPhone no hay forma de saber si ya
// se instaló, y si Chrome no ofrece el botón tampoco: ahí se confía en la persona.
// Con onCerrar se abre desde Perfil y sí se puede cerrar.
export default function InstalarApp({ prompt, onTerminar, onCerrar }) {
  const [so, setSo] = useState("otro");
  const [rechazo, setRechazo] = useState(false);
  const [lista, setLista] = useState(false);
  useEffect(() => {
    setSo(sistema());
    const instalada = () => setLista(true);
    window.addEventListener("appinstalled", instalada);
    return () => window.removeEventListener("appinstalled", instalada);
  }, []);

  async function instalar() {
    // El aviso de Chrome solo se puede usar una vez; si ya se usó, quedan los pasos a mano.
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === "accepted") setLista(true);
      else setRechazo(true);
    } catch { setRechazo(true); }
  }
  function seguir() {
    try { localStorage.setItem("cc_instalar_visto", "1"); } catch {}
    onTerminar();
  }

  // El primer paso del iPhone sobra si ya está en Safari.
  const enSafari = so === "ios" && !/CriOS|FxiOS|EdgiOS/i.test(navigator.userAgent);
  const pasos = (PASOS[so] || PASOS.compu).slice(enSafari ? 1 : 0);
  return (
    <div className="fixed inset-0 z-50 bg-bg overflow-y-auto" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <div className="min-h-full max-w-[400px] mx-auto px-6 py-8 flex flex-col justify-center gap-6">
        {onCerrar && <button onClick={onCerrar} aria-label="Cerrar" className="self-end -mb-4 w-11 h-11 flex items-center justify-center text-muted"><X size={22} /></button>}
        {lista ? (
          <>
            <Check size={52} className="text-[#4ADE80]" strokeWidth={3} />
            <div>
              <h1 className="text-[28px] font-[800] leading-tight tracking-[-0.03em]">Ahora ábrela desde su ícono</h1>
              <p className="text-[16px] text-muted leading-relaxed mt-2">{DONDE[so] || DONDE.compu} Dice “NiroAcademy”.</p>
              {so === "ios" && <p className="text-[16px] leading-relaxed mt-3">La primera vez te pedirá iniciar sesión otra vez. Usa <b>la misma cuenta</b>.</p>}
            </div>
            <button onClick={seguir} className="w-full min-h-12 rounded-chip bg-surface border-2 border-border font-bold">Seguir aquí por ahora</button>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              <img src="/icon-192.png" alt="" className="w-20 h-20" />
              <h1 className="text-[28px] font-[800] leading-tight tracking-[-0.03em]">{onCerrar ? "Instala la app" : "Último paso: instala la app"}</h1>
              <p className="text-[16px] text-muted leading-relaxed -mt-2">Así entras con un toque y te avisamos antes de perder tu racha. Ocupa muy poco espacio.</p>
            </div>
            {prompt && !rechazo ? (
              <button onClick={instalar} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold flex items-center justify-center gap-2"><Download size={18} />Instalar ahora</button>
            ) : (
              <>
                {rechazo && <p role="alert" className="text-[15px] font-bold text-[#FF6B81]">No se instaló. Puedes hacerlo así:</p>}
                <ol className="flex flex-col gap-4">
                  {pasos.map((p, i) => (
                    <li key={i} className="flex items-start gap-3 text-[16px] leading-relaxed">
                      <span className="w-7 h-7 shrink-0 rounded-full bg-accent text-black text-[14px] font-[800] flex items-center justify-center">{i + 1}</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ol>
                <button onClick={() => setLista(true)} className="w-full min-h-12 rounded-chip bg-accent text-black font-bold">Ya la instalé</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
