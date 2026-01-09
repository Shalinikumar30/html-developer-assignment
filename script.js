/* =========================
   ADD TO CART LINK CHANGE
========================= */
document.getElementById("shopBtn").addEventListener("click", function () {
  document.getElementById("product").scrollIntoView({
    behavior: "smooth"
  });
});


const fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
const purchaseRadios = document.querySelectorAll('input[name="purchase"]');
const addToCartBtn = document.getElementById('addToCart');

function updateCartLink() {
    let fragrance = document.querySelector('input[name="fragrance"]:checked')?.value;
    let purchase = document.querySelector('input[name="purchase"]:checked')?.value;

    if (fragrance && purchase) {
        addToCartBtn.href = `https://dummycart.com/${purchase}-${fragrance}`;
    }
}

fragranceRadios.forEach(radio => {
    radio.addEventListener('change', updateCartLink);
});

purchaseRadios.forEach(radio => {
    radio.addEventListener('change', updateCartLink);
});

/* =========================
   SUBSCRIPTION TOGGLE
========================= */

const subscriptionRadios = document.querySelectorAll('input[name="subscription"]');
const singleBox = document.getElementById('singleBox');
const doubleBox = document.getElementById('doubleBox');

subscriptionRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        if (radio.value === 'single') {
            singleBox.style.display = 'block';
            doubleBox.style.display = 'none';
        } else {
            singleBox.style.display = 'none';
            doubleBox.style.display = 'block';
        }
    });
});

/* =========================
   COUNT UP ANIMATION
========================= */

const counters = document.querySelectorAll('.counter');

const runCounter = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;

        const update = () => {
            count++;
            counter.innerText = count;
            if (count < target) {
                setTimeout(update, 30);
            }
        };
        update();
    });
};

window.addEventListener('scroll', () => {
    const section = document.querySelector('.stats');
    if (section && section.getBoundingClientRect().top < window.innerHeight) {
        runCounter();
    }
});
