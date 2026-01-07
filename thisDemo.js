// This keyword
const empInfo = {
  eFirstName: "Abdul Gafoor",
  eLastName: "Shaik Darga",
  FullName: function () {
    return this.eFirstName + " " + this.eLastName;
  },
};
console.log(empInfo.FullName());
