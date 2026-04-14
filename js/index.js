function shippingType() {
    let Wheight = Number(document.getElementById("wheight").value) || 0;
    let destination = document.getElementById("isInternational").value === "true"
    let urgency = document.getElementById("isUrgent").value === "true"

    let resultado =
        urgency ? "Priority" :
        destination ? "Special rate" :
        Wheight > 10 ? "With extra cost" :
        "Standard shipping";

    document.getElementById("shippingType").textContent = resultado;

}