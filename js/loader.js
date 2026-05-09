// Modified Loading Animation - Only the Grid Reveal Effect
// Removed dot grid animation and percentage counter

document.addEventListener('DOMContentLoaded', () => {
  // Make website content visible immediately
  document.body.classList.add('content-ready');

  // Create blue overlay
  const blueOverlay = document.createElement('div');
  blueOverlay.className = 'blue-overlay';
  document.body.appendChild(blueOverlay);

  // Define grid dimensions - 4x5 grid for bigger blocks
  const blockRows = 4;    
  const blockCols = 5;   
  
  // Create the grid cells
  const cells = [];
  
  for (let i = 0; i < blockRows; i++) {
    for (let j = 0; j < blockCols; j++) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      cell.style.top = `${(i / blockRows) * 100}%`;
      cell.style.left = `${(j / blockCols) * 100}%`;
      cell.style.width = `${100 / blockCols}%`;
      cell.style.height = `${100 / blockRows}%`;
      blueOverlay.appendChild(cell);
      cells.push(cell);
    }
  }
  
  // Shuffle the cells for random reveal
  const shuffleCells = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };
  
  const shuffledCells = shuffleCells(cells);
  
  // Animate cells disappearing with a short delay to allow the overlay to be visible first
  setTimeout(() => {
    shuffledCells.forEach((cell, index) => {
      setTimeout(() => {
        cell.style.opacity = '0';
        
        // Remove overlay when all cells have disappeared
        if (index === shuffledCells.length - 1) {
          setTimeout(() => {
            blueOverlay.remove();
            document.body.classList.add('loaded');
          }, 300);
        }
      }, index * 30); // 30ms delay between each cell animation
    });
  }, 1600); // Short delay to ensure the overlay is visible before animation starts
});
