function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    // Disable locomotive on mobile
    if (window.innerWidth <= 768) {
        ScrollTrigger.refresh();
        return;
    }

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        },
        pinType: document.querySelector("#main").style.transform
            ? "transform"
            : "fixed"
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
}

locomotiveAnimation();

function navbarAnimation(){
gsap.to("#nav1 svg:first-child", {
    y: -80,
    scrollTrigger: {
        trigger: "#page1",
        scroller: "#main",
        start: "top top",
        end: "top -100",
        scrub: true
    }
});

gsap.to("#nav1 svg:last-child", {
    y: -80,
    scrollTrigger: {
        trigger: "#page1",
        scroller: "#main",
        start: "top top",
        end: "top -100",
        scrub: true
    }
});
gsap.to("#nav2 #links",{
    transform: "translate(-100%)",
    opacity: 0,
    scrollTrigger: {
        trigger: "#page1",
        scroller: "#main",  
        start: "top 0",
        end: "top -5%",
        scrub: true
    }
});

}
navbarAnimation();

// Loading animation
function loading() {
    gsap.from("#page1 h1", {
        y: 100,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    });

    gsap.from("#video-container", {
        scale: 0.9,
        opacity: 0,
        duration: 0.5,
        delay: 1
    });
}
loading();
if (window.innerWidth <= 768) {
    gsap.utils.toArray("#image-container img").forEach((img) => {
        gsap.to(img, {
            y: "20%",
            scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
}

document.addEventListener("mousemove",function(dets){
    gsap.to("#cursor", {
        left:dets.x,
        top:dets.y  
    })
})
document.querySelectorAll(".child").forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        gsap.to("#cursor", {
       transform: `translate(-50%, -50%) scale(1)`,
     })  ;   
});
});
document.querySelectorAll(".child").forEach(function(elem){
    elem.addEventListener("mouseleave",function(){
        gsap.to("#cursor", {
       transform: `translate(-50%, -50%) scale(0)`,
     })  ;   
});
});