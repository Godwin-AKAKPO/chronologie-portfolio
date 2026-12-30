// Applique le thème avant l'affichage pour éviter un flash (préférence enregistrée, sinon système).
const code = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;
export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
