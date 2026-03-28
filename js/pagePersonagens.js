import { personagens } from "./personagens.js";



const containerPersonagem = document.querySelector('.containerPersonagem');
const imgPersonagem = document.getElementById("imgPersonagem")
const nomePersonagem = document.getElementById('nomePersonagem');
const descPersonagem = document.getElementById('descInfo');
const forcaPersonagem = document.getElementById('atributoForca');
const agilidadePersonagem = document.getElementById('atributoVelocidade');
const jujutsuPersonagem = document.getElementById('atributoJujutsu');
const iconPersonagem = document.querySelectorAll('.iconPersonagem');

iconPersonagem.forEach((e)=>{
    e.addEventListener("click", (btn)=>{
        const indice = btn.target.getAttribute("data-index");
        const personagem = personagens.find(p => p.id == indice);
        imgPersonagem.src  = `${personagem.img}`
        nomePersonagem.textContent = personagem.nome;
        descPersonagem.textContent = personagem.desc;
        forcaPersonagem.style.width = personagem.forca + "px";
        agilidadePersonagem.style.width = personagem.agilidade + "px";
        jujutsuPersonagem.style.width = personagem.jujutsu + "px";
    })
})


