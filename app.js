 let currentIndex = 0;
    const cardContainer = document.getElementById('cardContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const cardWidth = 175; // card width + gap
    const visibleCards = 4; // ek bar me dikhne wale cards
    const totalCards = cardContainer.children.length;

    function updateButtons() {
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex + visibleCards >= totalCards;
    }

    function nextCards() {
      if (currentIndex + visibleCards < totalCards) {
        currentIndex++;
        cardContainer.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        updateButtons();
      }
    }

    function prevCards() {
      if (currentIndex > 0) {
        currentIndex--;
        cardContainer.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        updateButtons();
      }
    }

     document.querySelector("video").currentTime = 8;