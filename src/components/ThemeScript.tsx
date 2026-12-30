// Applique le thème avant l'affichage pour éviter un flash (clair par défaut, sombre si le visiteur l'a choisi).
const code = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;
export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
