const scroll = new LocomotiveScroll({

    el: document.querySelector("#main"),

    smooth: true,

    multiplier: 1,

    lerp: 0.08

});


window.addEventListener("load", () => {
    scroll.update();
});