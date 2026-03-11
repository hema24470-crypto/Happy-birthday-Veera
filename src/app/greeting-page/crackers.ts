export function launchCrackers(container: HTMLElement) {
  for (let i = 0; i < 30; i++) {
    const cracker = document.createElement('div');
    cracker.className = 'cracker';
    cracker.style.left = Math.random() * 100 + 'vw';
    cracker.style.top = '100vh';
    cracker.style.background = `hsl(${Math.random()*360},100%,70%)`;
    container.appendChild(cracker);
    setTimeout(() => {
      cracker.style.transform = `translateY(-${Math.random()*80+20}vh)`;
      cracker.style.opacity = '0';
    }, 100);
    setTimeout(() => {
      container.removeChild(cracker);
    }, 2000);
  }
}
