// script.js
console.log('Cold As Hell Ice Cream - Loaded.');

// Subtle dynamic shadow effect based on mouse movement for the hero text
const header = document.querySelector('.giant-header');

document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20; 
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  
  if(header) {
    // Keep baseline 16px static shadow but add slight movement to it
    header.style.textShadow = `${16 + x}px ${16 + y}px 0px #000`;
  }
});
