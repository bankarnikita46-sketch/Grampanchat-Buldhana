const cards = document.querySelectorAll('.card');
cards.forEach(card=>{
    card.addEventListener('click',()=>{
        const modalId=card.getAttribute('data-modal');
        document.getElementById(modalId).style.display='block';
    });
});

const closes=document.querySelectorAll('.close');
closes.forEach(closeBtn=>{
    closeBtn.addEventListener('click',()=>{
        closeBtn.parentElement.parentElement.style.display='none';
    });
});

const modals=document.querySelectorAll('.modal');
modals.forEach(modal=>{
    modal.addEventListener('click',(e)=>{
        if(e.target===modal){ modal.style.display='none'; }
    });
});

// Open modal
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const modalId = card.getAttribute("data-modal");
        if(modalId){
            document.getElementById(modalId).style.display = "block";
        }
    });
});

// Close modal
document.querySelectorAll(".close").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.closest(".modal").style.display = "none";
    });
});

// Back button close
document.querySelectorAll(".back-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.closest(".modal").style.display = "none";
    });
});

