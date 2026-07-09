/*=========================================
        PORTFOLIO V2
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    initLoader();

    initNavbar();

    initScrollBar();

    initScrollTop();

    initMenu();

    initCursor();

});

/*=========================================
            LOADER
=========================================*/

function initLoader(){

    const loader = document.getElementById("loader");

    if(!loader) return;

    window.addEventListener("load",()=>{

        setTimeout(()=>{

            loader.classList.add("hide");

        },900);

    });

}

/*=========================================
            NAVBAR
=========================================*/

function initNavbar(){

    const navbar = document.querySelector(".navbar");

    if(!navbar) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY>60){

            navbar.classList.add("scrolled");

        }else{

            navbar.classList.remove("scrolled");

        }

    });

}

/*=========================================
        BARRA DE PROGRESO
=========================================*/

function initScrollBar(){

    const bar=document.getElementById("scrollBar");

    if(!bar) return;

    window.addEventListener("scroll",()=>{

        const total=

            document.documentElement.scrollHeight-

            window.innerHeight;

        const progress=

            (window.scrollY/total)*100;

        bar.style.width=progress+"%";

    });

}

/*=========================================
        BOTÓN SUBIR
=========================================*/

function initScrollTop(){

    const button=document.getElementById("scrollTop");

    if(!button) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY>500){

            button.classList.add("show");

        }else{

            button.classList.remove("show");

        }

    });

    button.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

/*=========================================
            MENÚ
=========================================*/

function initMenu(){

    const button=document.getElementById("menuButton");

    const menu=document.querySelector(".nav-menu");

    if(!button || !menu) return;

    button.addEventListener("click",()=>{

        menu.classList.toggle("active");

        button.classList.toggle("active");

    });

    document.querySelectorAll(".nav-menu a")

    .forEach(link=>{

        link.addEventListener("click",()=>{

            menu.classList.remove("active");

            button.classList.remove("active");

        });

    });

}

/*=========================================
            CURSOR
=========================================*/

function initCursor(){

    const cursor=document.getElementById("cursor");

    if(!cursor) return;

    window.addEventListener("mousemove",(e)=>{

        cursor.style.left=e.clientX+"px";

        cursor.style.top=e.clientY+"px";

    });

    document

    .querySelectorAll("a,button")

    .forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            cursor.style.width="42px";

            cursor.style.height="42px";

            cursor.style.background="rgba(88,166,255,.25)";

        });

        item.addEventListener("mouseleave",()=>{

            cursor.style.width="18px";

            cursor.style.height="18px";

            cursor.style.background="transparent";

        });

    });

}

/*=========================================
        EFECTO MÁQUINA DE ESCRIBIR
=========================================*/

function initTyping(){

    const element = document.getElementById("typing");

    if(!element) return;

    const words = [

        "Técnico en Informática",

        "Desarrollador Web",

        "Soporte IT",

        "Frontend Developer",

        "Apasionado por la Tecnología"

    ];

    let wordIndex = 0;

    let charIndex = 0;

    let deleting = false;

    function type(){

        const current = words[wordIndex];

        if(!deleting){

            element.textContent = current.substring(0,charIndex++);

            if(charIndex > current.length){

                deleting = true;

                setTimeout(type,1800);

                return;

            }

        }else{

            element.textContent = current.substring(0,charIndex--);

            if(charIndex < 0){

                deleting = false;

                wordIndex = (wordIndex + 1) % words.length;

                charIndex = 0;

            }

        }

        setTimeout(type,deleting ? 45 : 90);

    }

    type();

}

/*=========================================
        CONTADORES ANIMADOS
=========================================*/

function initCounters(){

    const counters = document.querySelectorAll("[data-counter]");

    if(!counters.length) return;

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting) return;

            const element = entry.target;

            const target = Number(element.dataset.counter);

            let current = 0;

            const step = Math.max(1,Math.ceil(target/80));

            const timer = setInterval(()=>{

                current += step;

                if(current >= target){

                    current = target;

                    clearInterval(timer);

                }

                element.textContent = current;

            },25);

            observer.unobserve(element);

        });

    },{

        threshold:.5

    });

    counters.forEach(counter=>observer.observe(counter));

}

/*=========================================
        SCROLL REVEAL
=========================================*/

function initReveal(){

    const elements = document.querySelectorAll(

        "section,.project-card,.certificate-card,.info-card,.tech-card,.stat-card,.timeline-item,.contact-card"

    );

    elements.forEach(el=>el.classList.add("reveal"));

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:.15

    });

    elements.forEach(el=>observer.observe(el));

}

/*=========================================
        INICIALIZACIÓN
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    initTyping();

    initCounters();

    initReveal();

});

/*=========================================
        MODO CLARO / OSCURO
=========================================*/

function initTheme(){

    const button = document.getElementById("themeButton");

    if(!button) return;

    const icon = button.querySelector("i");

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "light"){

        document.body.classList.add("light");

        if(icon){

            icon.className = "fa-solid fa-sun";

        }

    }

    button.addEventListener("click",()=>{

        document.body.classList.toggle("light");

        const light = document.body.classList.contains("light");

        localStorage.setItem(

            "theme",

            light ? "light" : "dark"

        );

        if(icon){

            icon.className = light

                ? "fa-solid fa-sun"

                : "fa-solid fa-moon";

        }

    });

}

/*=========================================
        LINK ACTIVO DEL MENÚ
=========================================*/

function initActiveLinks(){

    const sections = document.querySelectorAll("section[id]");

    const links = document.querySelectorAll(".nav-menu a");

    if(!sections.length || !links.length) return;

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting) return;

            const id = entry.target.getAttribute("id");

            links.forEach(link=>{

                link.classList.remove("active");

                if(

                    link.getAttribute("href") === "#" + id

                ){

                    link.classList.add("active");

                }

            });

        });

    },{

        threshold:.45

    });

    sections.forEach(section=>observer.observe(section));

}

/*=========================================
        SCROLL SUAVE
=========================================*/

function initSmoothScroll(){

    document

    .querySelectorAll('a[href^="#"]')

    .forEach(link=>{

        link.addEventListener("click",(e)=>{

            const target = document.querySelector(

                link.getAttribute("href")

            );

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

        });

    });

}

/*=========================================
        EFECTO PARALLAX HERO
=========================================*/

function initParallax(){

    const heroImage = document.querySelector(".hero-image");

    if(!heroImage) return;

    window.addEventListener("mousemove",(e)=>{

        const x = (e.clientX / window.innerWidth - .5) * 20;

        const y = (e.clientY / window.innerHeight - .5) * 20;

        heroImage.style.transform =

            `translate(${x}px, ${y}px)`;

    });

}

/*=========================================
        INICIALIZACIÓN
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    initTheme();

    initActiveLinks();

    initSmoothScroll();

    initParallax();

});

/*=========================================
        TILT 3D EN TARJETAS
=========================================*/

function initCardTilt(){

    const cards = document.querySelectorAll(

        ".project-card,.certificate-card,.info-card,.tech-card,.stat-card"

    );

    cards.forEach(card=>{

        card.addEventListener("mousemove",(e)=>{

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - .5) * 14;

            const rotateX = ((rect.height / 2 - y) / rect.height) * 14;

            card.style.transform =

                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform = "";

        });

    });

}

/*=========================================
        LAZY LOADING IMÁGENES
=========================================*/

function initLazyImages(){

    const images = document.querySelectorAll("img[data-src]");

    if(!images.length) return;

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting) return;

            const img = entry.target;

            img.src = img.dataset.src;

            img.removeAttribute("data-src");

            observer.unobserve(img);

        });

    },{

        rootMargin:"100px"

    });

    images.forEach(img=>observer.observe(img));

}

/*=========================================
        EFECTO HOVER BOTONES
=========================================*/

function initButtons(){

    document

    .querySelectorAll(".primary,.secondary")

    .forEach(button=>{

        button.addEventListener("mouseenter",()=>{

            button.style.transform="translateY(-5px) scale(1.03)";

        });

        button.addEventListener("mouseleave",()=>{

            button.style.transform="";

        });

    });

}

/*=========================================
        EFECTO PARALLAX SCROLL
=========================================*/

function initParallaxScroll(){

    const glow = document.querySelector(".glow");

    if(!glow) return;

    let ticking = false;

    function update(){

        const scroll = window.scrollY;

        glow.style.transform =

            `translate(-50%,-50%) translateY(${scroll*0.15}px)`;

        ticking = false;

    }

    window.addEventListener("scroll",()=>{

        if(!ticking){

            requestAnimationFrame(update);

            ticking = true;

        }

    });

}

/*=========================================
        INICIALIZACIÓN
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    initCardTilt();

    initLazyImages();

    initButtons();

    initParallaxScroll();

});

/*=========================================
        CURSOR GLOW
=========================================*/

function initCursorGlow(){

    const cursor = document.getElementById("cursor");

    if(!cursor) return;

    window.addEventListener("mousemove",(e)=>{

        cursor.animate({

            left:e.clientX + "px",

            top:e.clientY + "px"

        },{

            duration:120,

            fill:"forwards"

        });

    });

}

/*=========================================
        RIPPLE EFFECT
=========================================*/

function initRipple(){

    document.querySelectorAll(".primary,.secondary")

    .forEach(button=>{

        button.style.position="relative";

        button.style.overflow="hidden";

        button.addEventListener("click",(e)=>{

            const ripple=document.createElement("span");

            ripple.className="ripple";

            const rect=button.getBoundingClientRect();

            const size=Math.max(rect.width,rect.height);

            ripple.style.width=size+"px";

            ripple.style.height=size+"px";

            ripple.style.left=(e.clientX-rect.left-size/2)+"px";

            ripple.style.top=(e.clientY-rect.top-size/2)+"px";

            button.appendChild(ripple);

            setTimeout(()=>{

                ripple.remove();

            },650);

        });

    });

}

/*=========================================
        EFECTO MAGNÉTICO
=========================================*/

function initMagneticButtons(){

    document.querySelectorAll(".primary,.secondary")

    .forEach(button=>{

        button.addEventListener("mousemove",(e)=>{

            const rect=button.getBoundingClientRect();

            const x=e.clientX-rect.left;

            const y=e.clientY-rect.top;

            const moveX=(x-rect.width/2)/7;

            const moveY=(y-rect.height/2)/7;

            button.style.transform=

            `translate(${moveX}px,${moveY}px)`;

        });

        button.addEventListener("mouseleave",()=>{

            button.style.transform="";

        });

    });

}

/*=========================================
        HEADER SHADOW
=========================================*/

function initHeaderShadow(){

    const navbar=document.querySelector(".navbar");

    if(!navbar) return;

    window.addEventListener("scroll",()=>{

        navbar.style.boxShadow=

        window.scrollY>60

        ? "0 20px 60px rgba(0,0,0,.35)"

        : "none";

    });

}

/*=========================================
        INIT
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    initCursorGlow();

    initRipple();

    initMagneticButtons();

    initHeaderShadow();

});

/*=========================================
        EFECTO SPOTLIGHT
=========================================*/

function initSpotlight(){

    const body = document.body;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    window.addEventListener("mousemove",(e)=>{

        x = e.clientX;
        y = e.clientY;

        body.style.setProperty("--mouse-x",x+"px");
        body.style.setProperty("--mouse-y",y+"px");

    });

}

/*=========================================
        APARICIÓN ESCALONADA
=========================================*/

function initStagger(){

    const groups = [

        ".project-card",

        ".certificate-card",

        ".tech-card",

        ".info-card",

        ".stat-card"

    ];

    groups.forEach(selector=>{

        const elements=document.querySelectorAll(selector);

        elements.forEach((el,index)=>{

            el.style.transitionDelay=(index*80)+"ms";

        });

    });

}

/*=========================================
        EFECTO FLOAT
=========================================*/

function initFloatingCards(){

    const cards=document.querySelectorAll(

        ".project-card,.certificate-card"

    );

    cards.forEach((card,index)=>{

        const offset=index*0.7;

        function animate(){

            const time=Date.now()/900;

            card.style.transform +=

            ` translateY(${Math.sin(time+offset)*2}px)`;

            requestAnimationFrame(animate);

        }

        animate();

    });

}

/*=========================================
        PRELOAD IMÁGENES
=========================================*/

function preloadImages(){

    document.querySelectorAll("img")

    .forEach(img=>{

        if(img.complete){

            img.classList.add("loaded");

        }else{

            img.onload=()=>{

                img.classList.add("loaded");

            };

        }

    });

}

/*=========================================
        INICIALIZACIÓN
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    initSpotlight();

    initStagger();

    preloadImages();

    initFloatingCards();

});

/*=========================================
        UTILIDADES
=========================================*/

function debounce(callback, delay = 200){

    let timeout;

    return (...args)=>{

        clearTimeout(timeout);

        timeout = setTimeout(()=>{

            callback(...args);

        },delay);

    };

}

function throttle(callback, limit = 16){

    let waiting = false;

    return (...args)=>{

        if(waiting) return;

        callback(...args);

        waiting = true;

        setTimeout(()=>{

            waiting = false;

        },limit);

    };

}

/*=========================================
        NAVBAR ACTIVA
=========================================*/

function updateActiveSection(){

    const sections = document.querySelectorAll("section[id]");

    const links = document.querySelectorAll(".nav-menu a");

    let current = "";

    sections.forEach(section=>{

        const top = section.offsetTop - 140;
        const height = section.offsetHeight;

        if(window.scrollY >= top &&
           window.scrollY < top + height){

            current = section.id;

        }

    });

    links.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

}

/*=========================================
        HEADER HIDE / SHOW
=========================================*/

function initSmartHeader(){

    const header = document.querySelector("header");

    if(!header) return;

    let lastScroll = 0;

    window.addEventListener(

        "scroll",

        throttle(()=>{

            const current = window.scrollY;

            if(current > lastScroll && current > 120){

                header.style.transform = "translateY(-110%)";

            }else{

                header.style.transform = "translateY(0)";

            }

            lastScroll = current;

        })

    );

}

/*=========================================
        SCROLL RAF
=========================================*/

function initOptimizedScroll(){

    const update = ()=>{

        updateActiveSection();

    };

    window.addEventListener(

        "scroll",

        throttle(()=>{

            requestAnimationFrame(update);

        })

    );

}

/*=========================================
        OBSERVER IMÁGENES
=========================================*/

function initImageObserver(){

    const images = document.querySelectorAll("img");

    if(!images.length) return;

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("loaded");

                observer.unobserve(entry.target);

            }

        });

    },{

        threshold:.15

    });

    images.forEach(img=>observer.observe(img));

}

/*=========================================
        INICIALIZACIÓN
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    initSmartHeader();

    initOptimizedScroll();

    initImageObserver();

});

/*=========================================
        PORTFOLIO V2
        PARTE FINAL
=========================================*/

/*
===========================================
    ANIMACIÓN DE ENTRADA
===========================================
*/

function initWelcomeAnimation(){

    const hero = document.querySelector(".hero");

    if(!hero) return;

    hero.animate(

        [
            {
                opacity:0,
                transform:"translateY(40px)"
            },
            {
                opacity:1,
                transform:"translateY(0)"
            }
        ],

        {
            duration:1000,
            easing:"ease-out",
            fill:"forwards"
        }

    );

}

/*
===========================================
        MEJORA DE ACCESIBILIDAD
===========================================
*/

function initKeyboardNavigation(){

    document.querySelectorAll("button,a,input,textarea")

    .forEach(element=>{

        element.addEventListener("keyup",(e)=>{

            if(e.key==="Enter"){

                element.click();

            }

        });

    });

}

/*
===========================================
        DETECCIÓN DE RENDIMIENTO
===========================================
*/

function initPerformance(){

    window.addEventListener("load",()=>{

        if(!window.performance) return;

        const time = Math.round(

            performance.now()

        );

        console.log(

            `%cPortfolio cargado en ${time} ms`,

            "color:#58A6FF;font-weight:bold"

        );

    });

}

/*
===========================================
        OBSERVER GENERAL
===========================================
*/

function initObservers(){

    const observer = new MutationObserver(()=>{

        // reservado para futuras mejoras

    });

    observer.observe(document.body,{

        childList:true,

        subtree:true

    });

}

/*
===========================================
        MANEJO DE ERRORES
===========================================
*/

window.addEventListener("error",(event)=>{

    console.error(

        "Error detectado:",

        event.message

    );

});

/*
===========================================
        INICIALIZACIÓN FINAL
===========================================
*/

document.addEventListener("DOMContentLoaded",()=>{

    initWelcomeAnimation();

    initKeyboardNavigation();

    initPerformance();

    initObservers();

});

console.log(

`%c
██████╗  ██████╗ ██████╗ ████████╗
██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝
██████╔╝██║   ██║██████╔╝   ██║
██╔═══╝ ██║   ██║██╔══██╗   ██║
██║     ╚██████╔╝██║  ██║   ██║
╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝

Portfolio desarrollado por Valentino Ortiz
`,

"color:#58A6FF;font-size:12px;font-weight:bold;"

);