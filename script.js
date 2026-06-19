let seats = Array.from({ length: 100 }, (_, i) => ({
    number: i + 1,
    booked: false
  }));
  
  let selectedSeats = [];
  
  function drawSeats() {
    const grid = document.getElementById('seatGrid');
    grid.innerHTML = '';
  
    seats.forEach(seat => {
      const div = document.createElement('div');
      div.className = 'seat';
      div.textContent = seat.number;
  
      if (seat.booked) {
        div.classList.add('booked');
      } else if (selectedSeats.includes(seat.number)) {
        div.classList.add('selected');
      }
  
      div.onclick = () => {
        if (seat.booked) return;
        if (selectedSeats.includes(seat.number)) {
          selectedSeats = selectedSeats.filter(s => s !== seat.number);
        } else {
          selectedSeats.push(seat.number);
        }
        drawSeats();
      };
  
      grid.appendChild(div);
    });
  }
  
  function bookSeats() {
    const name = document.getElementById('userName').value.trim();
    if (!name || selectedSeats.length === 0) {
      alert('Enter your name and select at least one seat.');
      return;
    }
  
    seats = seats.map(seat =>
      selectedSeats.includes(seat.number)
        ? { ...seat, booked: true }
        : seat
    );
  
    alert(`🎉 ${selectedSeats.length} seats booked for ${name}!`);
    selectedSeats = [];
    drawSeats();
  }
  
  drawSeats();
  