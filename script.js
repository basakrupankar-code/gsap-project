gsap.registerPlugin(ScrollTrigger);
function page1animation() {
    const tl = gsap.timeline();
    tl.from("nav .part1", {
        y: 30,
        duration: 0.6,
        opacity: 0
    }, "anim1")
    tl.from("nav .part2 h4", {
        y: 30,
        duration: 0.6,
        stagger: 0.15,
        opacity: 0
    }, "anim2")
    tl.from("nav .part3", {
        y: 30,
        duration: 0.6,
        opacity: 0
    }, "anim3")
    tl.from(".textpart1 .header", {
        x: -100,
        duration: 0.6,
        opacity: 0
    }, "anim1")
    tl.from(".textpart2", {
        x: -100,
        duration: 0.6,
        opacity: 0
    }, "anim2")
    tl.from(".buttonpart", {
        y: -100,
        duration: 0.6,
        opacity: 0
    }, "anim3")
    tl.from(".img1", {
        x: -100,
        duration: 0.3,
        opacity: 0
    })
    tl.from(".img3", {
        x: 100,
        duration: 0.3,
        opacity: 0
    })
    tl.from(".img2", {
        duration: 0.3,
        opacity: 0
    })
}
page1animation()

function page2animation() {
    gsap.from(".page2 .imagepart", {
    x:1500,
    scale: 0,
    duration: 2,
    scrollTrigger: {
    trigger: ".page2 .imagepart",    
    start: "top 50%",     
    end: "top 100%",       
    scrub: 5,
    toggleActions: "play none none reverse"
  }
});
}
page2animation()

function page3animation() {
gsap.registerPlugin(ScrollTrigger);

const wrapper = document.querySelector(".page3 .imagepart");

gsap.to(wrapper, {
  x: () => -(wrapper.scrollWidth - window.innerWidth) + "px",
  ease: "none",
  scrollTrigger: {
    trigger: ".page3",
    start: "top top", 
    end: () => "+=" + wrapper.scrollWidth,
    scrub: 3,    // Smoothly follows the scrollbar
    pin: true,   // Keeps the section on screen while sliding
    anticipatePin: 1
  }
});
}
page3animation()