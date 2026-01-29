const cardData = [
    {
        cardname: "Amazon Pay ICICI Bank Credit Card",
        cardNos: 1,
        source: "https://ik.imagekit.io/lah6sw8ky/Credit_card_web_page/Amazon-Pay-ICICI-Bank-Credit-Card.webp?updatedAt=1740307040027"
    },
    {
        cardname: "Axis Bank My Zone Credit Card",
        cardNos: 2,
        source: "https://ik.imagekit.io/lah6sw8ky/Credit_card_web_page/Axis-Bank-My-Zone-Credit-Card.webp?updatedAt=1740307040267"
    },
    {
        cardname: "Flipkart Axis Bank Credit Card",
        cardNos: 3,
        source: "https://ik.imagekit.io/lah6sw8ky/Credit_card_web_page/Flipkart-Axis-Bank-Credit-Card.webp?updatedAt=1740307039951"
    },
    {
        cardname: "IndusInd Legend Credit Card",
        cardNos: 4,
        source: "https://ik.imagekit.io/lah6sw8ky/Credit_card_web_page/IndusInd-Legend-Credit-Card.png?updatedAt=1740307039706"
    },
    {
        cardname: "Swiggy HDFC Bank Credit Card",
        cardNos: 5,
        source: "https://ik.imagekit.io/lah6sw8ky/Credit_card_web_page/Swiggy-HDFC-Bank-Credit-Card.webp?updatedAt=1740307041032"
    },
    {
        cardname: "Amazon Pay ICICI Bank Credit Card",
        cardNos: 6,
        source: "https://ik.imagekit.io/lah6sw8ky/Credit_card_web_page/Amazon-Pay-ICICI-Bank-Credit-Card.webp?updatedAt=1740307040027"
    }
];


let sliderCard = ""
cardData.forEach((elem) => {
    sliderCard += `
   <div class="slider_card flex-shrink-0">
                <img src="${elem.source}" class="w-[90%]">
            </div>
    `
});
console.log(sliderCard)

const sliderCardcontainer = document.getElementById("slide_box")
sliderCardcontainer.innerHTML = sliderCard;

gsap.to(("#slide_box .slider_card"),{
    translateX: "-400%",
    duration: 10,
    repeat: -1,
   ease: "power2.inOut",
   yoyo: true
})