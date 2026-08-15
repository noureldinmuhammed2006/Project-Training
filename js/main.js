// [1] Open Mega Menu in Business List

document
  .getElementById("dropdownButton")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const dropdown = document.getElementById("dropdownContent");
    const arrow = document.getElementById("arrow");
    dropdown.classList.toggle("show");
    arrow.classList.toggle("rotate");
  });

document.addEventListener("click", function (event) {
  const dropdown = document.getElementById("dropdownContent");
  const button = document.getElementById("dropdownButton");
  const arrow = document.getElementById("arrow");
  if (!button.contains(event.target) && !dropdown.contains(event.target)) {
    dropdown.classList.remove("show");
    arrow.classList.remove("rotate");
  }
});

const mobIcon = document.getElementById("mobile-menu");
mobIcon.onclick = () => {
  document.querySelector("nav").style.display = "flex";
};

let closeMenu = document.getElementById("close-menu-mob");
closeMenu.onclick = () => {
  document.querySelector("nav").style.display = "none";
};

// [2] Infinte Image Slider

const carousel = document.querySelector(".carousel");
const arrowBtns = document.querySelectorAll(".wrapper i");
const firstCardWidth = document.querySelector(".card").offsetWidth;
const carouselChildren = [...carousel.children];

let isDragging = false,
  startX,
  startScrollLeft;

//Get the number of cards the can fit the carousel at once
let cardPreview = Math.round(carousel.offsetWidth / firstCardWidth);

// Insert copies of the last few cards to beginning of carousel for infinte scrolling
carouselChildren
  .slice(-cardPreview)
  .reverse()
  .forEach((card) => {
    carousel.insertAdjacentHTML("afterbegin", card.outerHTML);
  });
carouselChildren.slice(0, cardPreview).forEach((card) => {
  carousel.insertAdjacentHTML("beforeend", card.outerHTML);
});

//Add Event listener for the arrow buttons to scroll the carousel left and right
arrowBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    carousel.scrollLeft += btn.id === "left" ? -firstCardWidth : firstCardWidth;
  });
});

const dragStart = (e) => {
  isDragging = true;
  carousel.classList.add("dragging");

  // Record iniatial cursor and scroll position of the carousel
  startX = e.pageX;
  startScrollLeft = carousel.scrollLeft;
};

const dragging = (e) => {
  // if isDragging is false return from here
  if (!isDragging) return;

  // Updates the scroll posistion of the carousel based on the cursor movement
  carousel.scrollLeft = startScrollLeft - (e.pageX - startX);
};

const dragStop = () => {
  isDragging = false;
  carousel.classList.remove("dragging");
};

const infinteScroll = () => {
  if (carousel.scrollLeft === 0) {
    // If the Carousel is at the beginning, scroll to the end
    carousel.classList.add("no-transition");
    carousel.scrollLeft = carousel.scrollWidth - 2 * carousel.offsetWidth;
    carousel.classList.remove("no-transition");
  } else if (
    Math.ceil(carousel.scrollLeft) ===
    carousel.scrollWidth - carousel.offsetWidth
  ) {
    // If the Carousel is at the end, scroll to the beginning
    carousel.classList.add("no-transition");
    carousel.scrollLeft = carousel.offsetWidth;
    carousel.classList.remove("no-transition");
  }
};

carousel.addEventListener("mousemove", dragStart);
carousel.addEventListener("mousemove", dragging);
document.addEventListener("mousemove", dragStop);
carousel.addEventListener("scroll", infinteScroll);

// [3] Question Bars

function toggleDiv(index) {
  // Hide all bodies first
  document.querySelectorAll(".q-body").forEach((div) => {
    if (div.id !== "q-body-" + index) {
      div.classList.remove("active");
    }
  });

  // Toggle the clicked body's content
  document.getElementById("q-body-" + index).classList.toggle("active");
}

// [4] APPEAR THE CONTENT

document.addEventListener("DOMContentLoaded", function () {
  const items = document.querySelectorAll(".hidden");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("show");
          }, index * 200); // Delay each element for a staggered effect
        }
      });
    },
    { threshold: 0.2 } // Adjust threshold as needed
  );

  items.forEach((item) => observer.observe(item));
});

// [5] scroll to top
document.addEventListener("DOMContentLoaded", function () {
  const scrollButton = document.getElementById("scrollToTop");
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    let currentScrollY = window.scrollY;

    if (currentScrollY > 200) {
      if (currentScrollY > lastScrollY) {
        scrollButton.classList.add("show");
        scrollButton.classList.remove("hide");
      } else {
        scrollButton.classList.add("hide");
        scrollButton.classList.remove("show");
      }
    } else {
      scrollButton.classList.remove("show", "hide");
    }

    lastScrollY = currentScrollY;
  });

  // Scroll to top when button is clicked
  scrollButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
