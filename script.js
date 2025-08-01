function checkAnswers() {
    const priceRadio = document.querySelector(`input[name="q1"]:checked`);
    const personType = document.getElementById('person-type').value.toLowerCase(); // Normalize input

    const styleRadio = document.querySelector('input[name="q3"]:checked');
    const makeupRadio = document.querySelector('input[name="q4"]:checked');
    const colorRadio = document.querySelector('input[name="q5"]:checked');
    const hairColorRadio = document.querySelector('input[name="q6"]:checked');

    if (!styleRadio || !makeupRadio || !colorRadio || !hairColorRadio) {
        document.getElementById("result").innerHTML = "Please answer all questions.";
        return;
    }

    const style = styleRadio.value;
    const makeup = makeupRadio.value;
    const color = colorRadio.value;
    const hairColor = hairColorRadio.value;
    const price = priceRadio.value;
    console.log(style + price , personType , makeup ,color, hairColor)
    // Match 1
    if (
        style === "preppy" &&
        price == 10 &&
        personType === "extrovert" &&
        makeup === "no" &&
        color === "red" &&
        hairColor === "blonde"
    ) {
       
        document.getElementById("result").innerHTML =
            "Stores: Target, Walmart, Tj-Max | Makeup: clean girl | Jewelry: gold | Colors: cherry red, ivory, teal, light beige, blush pink, navy blue <a href='https://www.target.com/' target='_blank'> Target <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
        return;
    }
    // Match 2
    else if (
        style === "preppy" &&
        price == "50" &&
        personType === "introvert" &&
        makeup === "yes" &&
        color === "orange" &&
        hairColor === "brown"
    ) {
        document.getElementById("result").innerHTML =
            "Stores: Target, Edikted, Denny's | Makeup: clean girl | Jewelry: gold | Colors: Ivory, Olive green, terracotta <a href='https://shopdennys.com/?srsltid=AfmBOooX2ZH1N0P6cyF0JSDxPVA4p-8e04E2Y3oLr6eNRTO_M5uvDkPY' target='_blank'> Denny's <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
        return;
    }

    // Match 3
    else if (
        style === "preppy" &&
        price == "100" &&
        personType === "extrovert" &&
        makeup == "yes" &&
        color == "yellow" &&
        hairColor == "black"
    ) {
        document.getElementById("result").innerHTML =
            "Stores: Denny's, Lululemon, Edikted | Makeup: bold and finished | Jewlery: silver | Colors: Mustard yellow, purple, and cream <a href='https://shop.lululemon.com/' target='_blank'> Lululemon <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
        return;
    }
     // Match 4
     else if (
        style === "preppy" &&
        price == "50" &&
        personType === "extrovert" &&
        makeup == "no" &&
        color == "pink" &&
        hairColor == "black"
    ) {
        document.getElementById("result").innerHTML =
            "Stores: Denny's, Lululemon, Edikted | Makeup: natural cute girl | Jewlery: gold | Colors: hot pink,  charcoal gray, and soft lavender <a href='https://edikted.com/?__ptLanguage=en-US&srsltid=AfmBOorSj4nCQxRElX5oG-j-s5v528NS_s6cisECws970CCYoXBUw8V_' target='_blank'> Edikted <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
        return;
    }
// Match 5
else if (
    style === "preppy" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "pink" &&
    hairColor == "black"
) {
    document.getElementById("result").innerHTML =
        "Stores: Denny's, Lululemon, Edikted | Makeup: natural cute girl | Jewlery: gold | Colors: hot pink,  charcoal gray, and soft lavender <a href=`https://shopdennys.com/?srsltid=AfmBOooX2ZH1N0P6cyF0JSDxPVA4p-8e04E2Y3oLr6eNRTO_M5uvDkPY' target='_blank'> Denny's <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 6
if (
    style === "preppy" &&
    price == 10 &&
    personType === "extrovert" &&
    makeup === "yes" &&
    color === "purple" &&
    hairColor === "blonde"
) {
   
    document.getElementById("result").innerHTML =
        "Stores: Target, Walmart, Tj-Max | Makeup: clean girl | Jewelry: gold | Colors: lavender, ivory, light beige, blush pink, navy blue <a href='https://www.walmart.com/' target='_blank'> Walmart <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 7
if (
    style === "preppy" &&
    price == 10 &&
    personType === "introvert" &&
    makeup === "no" &&
    color === "blue" &&
    hairColor === "brown"
) {
   
    document.getElementById("result").innerHTML =
        "Stores: Target, Walmart, Tj-Max | Makeup: clean girl | Jewelry: gold | Colors: pastel blue, blush pink, ivory a href='https://www.target.com/' target='_blank'> Target <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 8
if (
    style === "preppy" &&
    price == 50 &&
    personType === "extrovert" &&
    makeup === "yes" &&
    color === "yellow" &&
    hairColor === "red"
) {
   
    document.getElementById("result").innerHTML =
        "Stores: Target, Walmart, Tj-Max | Makeup: clean girl | Jewelry: gold | Colors: pastel yellow, light blue, pink <a href='https://www.target.com/' target='_blank'> Target <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 9
if (
    style === "preppy" &&
    price == 50 &&
    personType === "extrovert" &&
    makeup === "no" &&
    color === "purple" &&
    hairColor === "blonde"
) {
   
    document.getElementById("result").innerHTML =
        "Stores: Target, Walmart, Tj-Max | Makeup: clean girl | Jewelry: gold | Colors: lavender, ivory, light beige, blush pink, navy blue <a href='https://www.target.com/' target='_blank'> Target <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 10
if (
    style === "preppy" &&
    price == 100 &&
    personType === "extrovert" &&
    makeup === "yes" &&
    color === "purple" &&
    hairColor === "blonde"
) {
   
    document.getElementById("result").innerHTML =
        "Stores: Lululemon, Edikted, Denny's | Makeup: cutesy, and bold | Jewelry: gold | Colors: lavender, ivory, light beige, blush pink, navy blue <a href='https://shopdennys.com/?srsltid=AfmBOooX2ZH1N0P6cyF0JSDxPVA4p-8e04E2Y3oLr6eNRTO_M5uvDkPY' target='_blank'> Denny's <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 11
else if (
    style === "chic" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "yellow" &&
    hairColor == "red"
) {
    document.getElementById("result").innerHTML =
        "Stores: Edikted, Zara | Makeup: bold and confident | Jewlery: gold | Colors: mustard yellow, terracotta, emerald green <a href='https://www.zara.com/us/' target='_blank'> Zara <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 12
else if (
    style === "chic" &&
    price == "10" &&
    personType === "introvert" &&
    makeup == "no" &&
    color == "blue" &&
    hairColor == "blonde"
) {
    document.getElementById("result").innerHTML =
        "Stores: Walmart, Target(the BEST dupes) | Makeup: clean girl(keep it natural) | Jewlery: silver(but gold could also work ok) | Colors: royal blue , rosy pink, ivory <a href='https://www.target.com/' target='_blank'> Target <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"; 
    return;
}
// Match 13
else if (
    style === "chic" &&
    price == "100" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "red" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: Reformation, Zara, Aritzia | Makeup: cutesy and clean | Jewlery: gold | Colors: crimson, olive green, camel <a href='https://www.aritzia.com/us/en' target='_blank'> Aritzia <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 14
else if (
    style === "chic" &&
    price == "50" &&
    personType === "introvert" &&
    makeup == "no" &&
    color == "purple" &&
    hairColor == "black"
) {
    document.getElementById("result").innerHTML =
        "Stores: Edikted, Zara, Target(if you want some great dupes) | Makeup: clean girl | Jewlery: silver | Colors: lavender, silver, navy, plum <a href='https://www.zara.com/us/' target='_blank'> Zara <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 15
else if (
    style === "goth" &&
    price == "10" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "blue" &&
    hairColor == "black"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Shein, Amazon | Makeup: goth | Jewlery: silver | Colors: navy, black, gray <a href='https://www.zara.com/us/' target='_blank'> Zara <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 16
else if (
    style === "goth" &&
    price == "50" &&
    personType === "introvert" &&
    makeup == "yes" &&
    color == "purple" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: Shein(great cheap clothes), H&M, Killstar | Makeup: goth | Jewlery: gold(but silver could also work) | Colors: plum, black, gray <a href='https://www2.hm.com/en_us/kids.html' target='_blank'> H&M <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 17
else if (
    style === "goth" &&
    price == "100" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "red" &&
    hairColor == "blonde"
) {
    document.getElementById("result").innerHTML =
        "Stores: Baldwin, H&M, Demonia | Makeup: goth | Jewlery: gold | Colors: red, black, gray <a href='https://demoniacult.com/?srsltid=AfmBOorDau5DXV2m8eXhw69Kjum_1tdpKwI6pkTV_EV0MWQQyLJj0bLQ' target='_blank'> Demonia <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 18
else if (
    style === "goth" &&
    price == "100" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "red" &&
    hairColor == "blonde"
) {
    document.getElementById("result").innerHTML =
        "Stores: Baldwin, H&M, Demonia | Makeup: goth | Jewlery: gold | Colors: red, black, gray <a href='https://demoniacult.com/?srsltid=AfmBOorDau5DXV2m8eXhw69Kjum_1tdpKwI6pkTV_EV0MWQQyLJj0bLQ' target='_blank'> Demonia <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 19
else if (
    style === "sporty" &&
    price == "10" &&
    personType === "introvert" &&
    makeup == "no" &&
    color == "blue" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: target, Walmart, shein | Makeup: clean | Jewlery: silver(gold could also work) | Colors: blush pink, normal blue, white <a href='https://www.target.com/b/art-class/-/N-holui' target='_blank'> Demonia <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 20
else if (
    style === "sporty" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "yellow" &&
    hairColor == "blonde"
) {
    document.getElementById("result").innerHTML =
        "Stores: Athleta, Target, Forever 21 | Makeup: cold tones | Jewlery: gold | Colors: blush pink, mustard yellow, ivory  <a href='https://athleta.gap.com/' target='_blank'> Athleta <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 21
else if (
    style === "sporty" &&
    price == "100" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "purple" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: Lululemon, Athleta | Makeup: clean | Jewlery: gold | Colors: purple, mustard yellow, black <a href='https://shop.lululemon.com/' target='_blank'> Lululemon <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 22
else if (
    style === "sporty" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "pink" &&
    hairColor == "black"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Lululemon, Shein | Makeup: clean | Jewlery: gold | Colors: blush pink, normal blue, white, yellow <a href='https://shop.lululemon.com/' target='_blank'> Lululemon <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 23
else if (
    style === "sporty" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "pink" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Lululemon, Shein, Alo | Makeup: clean | Jewlery: gold | Colors: blush pink, normal blue, white, yellow <a href='https://www.aloyoga.com/?srsltid=AfmBOorJ45Ql7I13F1QUAK-opGiLpVVPH4sy8OSUKrMkkYSbY5xLha-I' target='_blank'> Alo <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 24
else if (
    style === "sporty" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "pink" &&
    hairColor == "blonde"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Lululemon, Shein | Makeup: clean | Jewlery: gold (or silver works too) | Colors: blush pink, normal blue, white, yellow <a href='https://shop.lululemon.com/' target='_blank'> Lululemon <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 25
else if (
    style === "sporty" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "yellow" &&
    hairColor == "red"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Lululemon, Shein | Makeup: clean | Jewlery: gold(silver also is really good) | Colors: blush pink, normal blue, white, yellow <a href='https://shop.lululemon.com/' target='_blank'> Lululemon <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 26
else if (
    style === "coquette" &&
    price == "10" &&
    personType === "introvert" &&
    makeup == "no" &&
    color == "pink" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Walmart, Shein | Makeup: clean | Jewlery: gold | Colors: blush pink, pastel yellow , white, <a href='https://us.shein.com/' target='_blank'> Shein <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 27
else if (
    style === "coquette" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "pink" &&
    hairColor == "blonde"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Edikted, Forever 21 | Makeup: kawaii | Jewlery: gold | Colors: blush pink, pastel yellow , white, <a href='https://edikted.com/?__ptLanguage=en-US&srsltid=AfmBOorSj4nCQxRElX5oG-j-s5v528NS_s6cisECws970CCYoXBUw8V_' target='_blank'> Edikted <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 28
else if (
    style === "coquette" &&
    price == "100" &&
    personType === "extrovert" &&
    makeup == "no" &&
    color == "purple" &&
    hairColor == "black"
) {
    document.getElementById("result").innerHTML =
        "Stores: Forever 21, Edikted | Makeup: clean/kawaii | Jewlery: silver | Colors: lavender, pastel yellow , white, <a href='https://edikted.com/?__ptLanguage=en-US&srsltid=AfmBOorSj4nCQxRElX5oG-j-s5v528NS_s6cisECws970CCYoXBUw8V_' target='_blank'> Edikted <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 29
else if (
    style === "coquette" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "pink" &&
    hairColor == "blonde"
) {
    document.getElementById("result").innerHTML =
        "Stores: Mauv studio, Edikted, Target | Makeup: kawaii | Jewlery: gold | Colors: blush pink, pastel yellow , white, <a href='https://edikted.com/?__ptLanguage=en-US&srsltid=AfmBOorSj4nCQxRElX5oG-j-s5v528NS_s6cisECws970CCYoXBUw8V_' target='_blank'> Edikted <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 30
else if (
    style === "coquette" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "pink" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: Mauv studio, Edikted, Target | Makeup: kawaii | Jewlery: gold | Colors: blush pink, pastel yellow , white, <a href='https://edikted.com/?__ptLanguage=en-US&srsltid=AfmBOorSj4nCQxRElX5oG-j-s5v528NS_s6cisECws970CCYoXBUw8V_' target='_blank'> Edikted <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 31
else if (
    style === "coquette" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "pink" &&
    hairColor == "black"
) {
    document.getElementById("result").innerHTML =
        "Stores: Mauv studio, Edikted, Target | Makeup: kawaii | Jewlery: gold | Colors: blush pink, pastel yellow , white, <a href='https://edikted.com/?__ptLanguage=en-US&srsltid=AfmBOorSj4nCQxRElX5oG-j-s5v528NS_s6cisECws970CCYoXBUw8V_' target='_blank'> Edikted <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 32
else if (
    style === "coquette" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "pink" &&
    hairColor == "red"
) {
    document.getElementById("result").innerHTML =
        "Stores: Mauv studio, Edikted, Target | Makeup: kawaii | Jewlery: gold | Colors: blush pink, pastel yellow , white, <a href='https://edikted.com/?__ptLanguage=en-US&srsltid=AfmBOorSj4nCQxRElX5oG-j-s5v528NS_s6cisECws970CCYoXBUw8V_' target='_blank'> Edikted <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 33
else if (
    style === "classic" &&
    price == "10" &&
    personType === "introvert" &&
    makeup == "no" &&
    color == "pink" &&
    hairColor == "brown"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, Walmart | Makeup: clean | Jewlery: gold | Colors: blush pink, blue , white, <a href='https://www.target.com/b/art-class/-/N-holui' target='_blank'> Target <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 34
else if (
    style === "classic" &&
    price == "50" &&
    personType === "extrovert" &&
    makeup == "yes" &&
    color == "yellow" &&
    hairColor == "red"
) {
    document.getElementById("result").innerHTML =
        "Stores: Target, H&M | Makeup: clean | Jewlery: gold | Colors: yellow, blue, pink/red/orange <a href='https://www2.hm.com/en_us/kids.html' target='_blank'> H&M <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}
// Match 35
else if (
    style === "classic" &&
    price == "100" &&
    personType === "introvert" &&
    makeup == "no" &&
    color == "blue" &&
    hairColor == "black"
) {
    document.getElementById("result").innerHTML =
        "Stores: Mango, H&M, Zara | Makeup: clean | Jewlery: gold | Colors: classic blue, yellow, red <a href='https://shop.mango.com/us/en/c/teen/teena/sale-70-off_0f4060d7' target='_blank'> Mango <a/> <a href='https://www.kendrascott.com/?srsltid=AfmBOoov-P3Y2qcLnDkooYttk4wiPSakgUCA1vls0fvApe5__xJvrtv-' target='_blank'> Kendra Scott <a/>"
    return;
}







    else{
        document.getElementById("result").innerHTML = "Not finished, Just a girl";
        return;
    }

    // Default
    document.getElementById("result").innerHTML = "No exact match found. Try changing your answers.";
}
