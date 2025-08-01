document.addEventListener("DOMContentLoaded", () => {
  // Select all necessary elements from the DOM
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const closeBtn = document.getElementById("closeBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let currentImageIndex = 0;
  let imagesInView = []; // This array will hold the currently visible images for navigation

  /**
   * Updates the `imagesInView` array and sets up click listeners for all gallery items.
   */
  const setupGallery = () => {
    // Get all currently visible gallery items
    const visibleGalleryItems = Array.from(
      gallery.querySelectorAll(".gallery-item")
    ).filter((item) => item.style.display !== "none");
    imagesInView = visibleGalleryItems;

    // Add click event listeners to each image item
    imagesInView.forEach((item, index) => {
      item.onclick = () => openLightbox(index);
    });
  };

  /**
   * Opens the lightbox and displays the selected image.
   * @param {number} index - The index of the image to display in the `imagesInView` array.
   */
  const openLightbox = (index) => {
    currentImageIndex = index;
    const imgSrc = imagesInView[currentImageIndex].querySelector("img").src;
    lightboxImage.src = imgSrc;
    lightbox.classList.add("active");
  };

  /**
   * Closes the lightbox view.
   */
  const closeLightbox = () => {
    lightbox.classList.remove("active");
  };

  /**
   * Displays the next image in the lightbox carousel.
   */
  const showNextImage = () => {
    currentImageIndex = (currentImageIndex + 1) % imagesInView.length;
    const imgSrc = imagesInView[currentImageIndex].querySelector("img").src;
    lightboxImage.src = imgSrc;
  };

  /**
   * Displays the previous image in the lightbox carousel.
   */
  const showPrevImage = () => {
    currentImageIndex =
      (currentImageIndex - 1 + imagesInView.length) % imagesInView.length;
    const imgSrc = imagesInView[currentImageIndex].querySelector("img").src;
    lightboxImage.src = imgSrc;
  };

  // Event listeners for lightbox controls
  closeBtn.addEventListener("click", closeLightbox);
  nextBtn.addEventListener("click", showNextImage);
  prevBtn.addEventListener("click", showPrevImage);

  // Close lightbox when clicking the overlay
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Filter functionality
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Deactivate all buttons and activate the clicked one
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      const allGalleryItems = gallery.querySelectorAll(".gallery-item");

      // Show/hide images based on the filter
      allGalleryItems.forEach((item) => {
        const category = item.dataset.category;
        if (filter === "all" || filter === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });

      // Re-setup the gallery to update which images are navigable in the lightbox
      setupGallery();
    });
  });

  // Optional: Close lightbox with the 'Escape' key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });

  // Initial setup of the gallery on page load
  setupGallery();
});
