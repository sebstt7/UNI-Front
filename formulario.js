export function configurarFormulario({ formEl, botaoEl }) {
    if (!formEl || !botaoEl) return;

    let enviando = false;

    formEl.addEventListener("submit", () => {
        if (enviando) return;
        enviando = true;

        requestAnimationFrame(() => {
            botaoEl.disabled = true;
            botaoEl.textContent = "Aguarde...";
        });
    });
}