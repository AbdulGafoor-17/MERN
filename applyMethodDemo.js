// Apply Method
const sInfo = {
  sDetails: function (qualification, phnNumber) {
    return (
      this.rollNO + " " + this.name + " " + qualification + " " + phnNumber
    );
  },
};
const stu = {
  rollNO: 20,
  name: "Abdul Gafoor",
};
console.log(sInfo.sDetails.apply(stu, ["Btech", 1234567890]));
