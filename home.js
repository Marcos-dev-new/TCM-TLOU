// --- MENU MOBILE ---
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("show");

  // Alterna o ícone (menu fechar)
  menuIcon.classList.toggle("fa-bars");
  menuIcon.classList.toggle("fa-times");
});

// --- SUBMENU QUE EXPANDE O NAV NO MOBILE ---
const menuButtons = document.querySelectorAll(".menu > button");

menuButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    
    const parentMenu = btn.parentElement;
    const submenu = parentMenu.querySelector(".submenu");

    // fecha os outros menus
    document.querySelectorAll(".menu.expanded").forEach((m) => {
      if (m !== parentMenu) {
        m.classList.remove("expanded");
        const otherSub = m.querySelector(".submenu");
        if (otherSub) otherSub.style.maxHeight = "0px";
      }
    });

    // alternar o atual
    parentMenu.classList.toggle("expanded");

    if (parentMenu.classList.contains("expanded")) {
      submenu.style.maxHeight = submenu.scrollHeight + "px";
    } else {
      submenu.style.maxHeight = "0px";
    }
  });
});


// --- Fecha menus expandidos ao clicar fora ---
document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu")) {
    document.querySelectorAll(".menu.expanded").forEach((m) =>
      m.classList.remove("expanded")
    );
  }
});



// --- SCROLLREVEAL (apenas uma vez) ---
const revelar = ScrollReveal({ reset: true });

// --- Efeitos de revelação ---
revelar.reveal('.efect-top', {
  duration: 2000,
  distance: '90px'
});

revelar.reveal('.efect-left', {
  duration: 2000,
  distance: '90px',
  origin: 'left'
});

revelar.reveal('.appear-effect13', {
  duration: 2000,
  distance: '90px',
  origin: 'bottom',
  delay: 1000
});

revelar.reveal('.appear-effect1', {
  duration: 4000,
  distance: '50px',
  origin: 'left'
});

revelar.reveal('.appear-effect2', {
  duration: 4000,
  distance: '50px',
  origin: 'right',
  delay: 2000
});

revelar.reveal('.appear-effect3', {
  duration: 4500,
  distance: '50px',
  origin: 'bottom'
});

revelar.reveal('.appear-effect4', {
  duration: 4000,
  distance: '25px',
  origin: 'right'
});

revelar.reveal('.appear-effect5', {
  duration: 4000,
  distance: '30px',
  origin: 'bottom'
});

revelar.reveal('.appear-effect8', {
  duration: 2000,
  distance: '50px',
  origin: 'bottom'
});

revelar.reveal('.appear-effect9', {
  duration: 2100,
  distance: '50px',
  origin: 'bottom',
  delay: 1000
});

revelar.reveal('.appear-effect10', {
  duration: 2100,
  distance: '25px',
  origin: 'top'
});

revelar.reveal('.appear-effect11', {
  duration: 2100,
  distance: '25px',
  origin: 'left'
});

revelar.reveal('.appear-effect12', {
  duration: 2100,
  distance: '25px',
  origin: 'left',
  delay: 1000
});

// --- LOGIN (verificação simples) ---
function verificarAcesso() {
  const usu = document.getElementById("usuario").value;
  const sen = document.getElementById("senha").value;
  if (usu === "Abby" && sen === "fdp") {
    location.href = "bombom.html";
  } else {
    alert("usuário e/ou senha inválidos");
  }
}


// --- MODAL DE IMAGENS ---
function abrirImagem(img) {
  const modal = document.getElementById("imagemFullscreen");
  const imgAmpliada = document.getElementById("imgAmpliada");
  const legenda = document.getElementById("legenda");

  modal.style.display = "block";
  imgAmpliada.src = img.src;
  legenda.textContent = img.alt;
}

function fecharImagem() {
  document.getElementById("imagemFullscreen").style.display = "none";
}
