
const WHATSAPP_NUMBER = "5541998887766";

const PROCEDURES = [
    { id: 1, name: "Clareamento a Laser Avançado", category: "Prevenção", price: 850.00, image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80", desc: "Sorriso até 3 tons mais branco em uma única sessão segura." },
    { id: 2, name: "Lentes de Contato Dental (Por dente)", category: "Estética", price: 1450.00, image: "https://images.unsplash.com/photo-1606811841689-23dfddce6395?auto=format&fit=crop&w=600&q=80", desc: "Porcelanas ultrafinas para correção de formato e cor." },
    { id: 3, name: "Implante Dentário Unitário", category: "Cirurgia", price: 1890.00, image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80", desc: "Reposição fixa e definitiva com pino de titânio." },
    { id: 4, name: "Limpeza Preventiva & Profilaxia", category: "Prevenção", price: 220.00, image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80", desc: "Remoção de tártaro, placa bacteriana e jato de bicarbonato." }
];

const TESTIMONIALS = [
    { name: "Mariana Souza", role: "Paciente de Lentes", text: "Fazer minhas lentes de contato dental na Odonto Partners foi a melhor decisão da minha vida. Atendimento impecável e resultado natural!", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
    { name: "Carlos Eduardo", role: "Paciente de Implante", text: "Profissionais extremamente competentes. O procedimento de implante foi totalmente indolor e a recuperação foi rápida.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
    { name: "Juliana Mendes", role: "Paciente de Clareamento", text: "Meu sorriso ficou radiante! A clínica é super moderna, limpa e aconchegante. Recomendo de olhos fechados.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" }
];

let cart = JSON.parse(localStorage.getItem("odontoCart")) || [];
let currentSlide = 0;

function saveCart() {
    localStorage.setItem("odontoCart", JSON.stringify(cart));
}

function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
}

function navigate(viewId) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function moveCarousel(direction) {
    const track = document.getElementById("carouselTrack");
    if (!track) return;
    const slides = track.children;
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function toggleCartDrawer() {
    document.getElementById("cartDrawer").classList.toggle("open");
    document.getElementById("drawerOverlay").classList.toggle("open");
    renderCartDrawer();
}

function addToCart(id) {
    const proc = PROCEDURES.find(p => p.id === id);
    if (!proc) return;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ ...proc, qty: 1 });
    saveCart();
    updateCartCount();
    toggleCartDrawer();
}

function updateCartQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartCount();
    renderCartDrawer();
}

function updateCartCount() {
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById("cartCount").innerText = count;
}

function renderCartDrawer() {
    const listEl = document.getElementById("drawerCartItems");
    const totalEl = document.getElementById("drawerTotalPrice");
    const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

    totalEl.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
    listEl.innerHTML = cart.length ? cart.map(item => `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; border-bottom:1px solid #eee; padding-bottom:12px;">
            <div>
                <strong style="font-size:0.95rem; display:block;">${item.name}</strong>
                <small style="color:#666;">R$ ${item.price.toFixed(2).replace('.', ',')} un.</small>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
                <button onclick="updateCartQty(${item.id}, -1)" class="interactive-btn" style="padding:4px 10px; background:#F1F5F9; border:1px solid var(--borda); border-radius:6px; cursor:pointer; font-weight:700; box-shadow: 0 4px 10px rgba(0,0,0,0.06);">-</button>
                <span style="font-weight:700;">${item.qty}</span>
                <button onclick="updateCartQty(${item.id}, 1)" class="interactive-btn" style="padding:4px 10px; background:#F1F5F9; border:1px solid var(--borda); border-radius:6px; cursor:pointer; font-weight:700; box-shadow: 0 4px 10px rgba(0,0,0,0.06);">+</button>
            </div>
        </div>
    `).join("") : "<p style='color:#888;'>Nenhum procedimento selecionado.</p>";
}

function checkoutWhatsApp() {
    if (cart.length === 0) { alert("Nenhum procedimento selecionado!"); return; }
    const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const msg = `Olá, *Odonto Partners*! Gostaria de solicitar orçamento para os seguintes procedimentos:\n\n` +
        cart.map(i => `• ${i.qty}x ${i.name} (R$ ${(i.price * i.qty).toFixed(2).replace('.', ',')})`).join("\n") +
        `\n\n*Estimativa:* R$ ${total.toFixed(2).replace('.', ',')}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

function scheduleWhatsApp(e) {
    e.preventDefault();
    const name = document.getElementById("patientName").value;
    const service = document.getElementById("patientService").value;
    const date = document.getElementById("patientDate").value;

    const msg = `Olá, *Odonto Partners*! Gostaria de agendar uma consulta:\n\n` +
        `*Paciente:* ${name}\n*Procedimento:* ${service}\n*Data:* ${date}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

function renderTestimonials() {
    const homeT = document.getElementById("homeTestimonialsGrid");
    const fullT = document.getElementById("fullTestimonialsGrid");
    
    const tpl = TESTIMONIALS.map(t => `
        <div class="testimonial-card">
            <div>
                <div class="stars">
                    <i data-lucide="star" style="width:16px; height:16px; fill:#F59E0B;"></i>
                    <i data-lucide="star" style="width:16px; height:16px; fill:#F59E0B;"></i>
                    <i data-lucide="star" style="width:16px; height:16px; fill:#F59E0B;"></i>
                    <i data-lucide="star" style="width:16px; height:16px; fill:#F59E0B;"></i>
                    <i data-lucide="star" style="width:16px; height:16px; fill:#F59E0B;"></i>
                </div>
                <p>"${t.text}"</p>
            </div>
            <div class="client-info">
                <img src="${t.avatar}" alt="${t.name}" class="client-avatar">
                <div>
                    <h4>${t.name}</h4>
                    <small>${t.role}</small>
                </div>
            </div>
        </div>
    `).join("");

    if (homeT) homeT.innerHTML = tpl;
    if (fullT) fullT.innerHTML = tpl;
}

function renderProcedures() {
    const homeGrid = document.getElementById("homeProceduresGrid");
    if (homeGrid) homeGrid.innerHTML = PROCEDURES.slice(0, 3).map(cardTpl).join("");

    const allGrid = document.getElementById("allProceduresGrid");
    if (allGrid) {
        const search = (document.getElementById("procedureSearch")?.value || "").toLowerCase();
        const cat = document.getElementById("procedureCategoryFilter")?.value || "Todas";
        const filtered = PROCEDURES.filter(p => {
            const matchS = p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search);
            const matchC = cat === "Todas" || p.category === cat;
            return matchS && matchC;
        });
        allGrid.innerHTML = filtered.length ? filtered.map(cardTpl).join("") : "<p style='color:#888;'>Nenhum procedimento encontrado.</p>";
    }
    renderIcons();
}

function cardTpl(p) {
    return `
        <div class="procedure-card">
            <div class="card-img-wrap">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="card-body">
                <div>
                    <span class="card-tag">${p.category}</span>
                    <h3>${p.name}</h3>
                    <p>${p.desc}</p>
                </div>
                <div>
                    <div class="card-price">R$ ${p.price.toFixed(2).replace('.', ',')}</div>
                    <button class="btn-outline" onclick="addToCart(${p.id})">
                        <i data-lucide="plus" style="width:16px; height:16px;"></i> Adicionar à Sacola
                    </button>
                </div>
            </div>
        </div>
    `;
}

document.addEventListener("DOMContentLoaded", () => {
    renderProcedures();
    renderTestimonials();
    updateCartCount();
    renderIcons();
    // Auto slide carousel a cada 5 segundos
    setInterval(() => moveCarousel(1), 5000);
});
