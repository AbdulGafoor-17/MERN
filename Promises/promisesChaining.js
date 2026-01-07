const ticketBooking = new Promise((resolve, reject) => {
  const bookticket = (msg) => {
    return new Promise((resolve, reject) => {
      console.log(msg + "Ticket Booked");
    });
  };
  const popCorn = (msg) => {
    return new Promise((resolve, reject) => {
      console.log(msg + "Get PopCorn");
    });
    const coke = (msg) => {
      return new Promise((reject, resolve) => {
        console.log(msg + "Get Coke");
      });
    };
  };
});
ticketBooking()
  .then((res) => {
    return popCorn(res);
  })
  .then((res) => {
    return console.log(movie);
  })
  .catch((err) => {
    console.log("Error!");
  });
