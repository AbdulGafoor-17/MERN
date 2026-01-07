// API calling with Async-Await
const getDetails = async () => {
  //   Request Data Gathering logic
  let uId = document.getElementById("userId").value;
  let pInfo = document.getElementById("simple");
  let div = document.getElementById("sample");
  pInfo.style.display = "block";
  //   Business Logic
  try {
    const [userResult, postResult] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${uId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${uId}`),
    ]);
    const userData = await userResult.json();
    const postData = await postResult.json();
    div.innerHTML = `
      <h2>${userData.name}</h2>
      <p><strong>Email:</strong> ${userData.email}</p>
      <h3>Posts:</h3>
      <ul>
        ${postData.map((item) => `<li>${item.title}</li>`).join("")}
      </ul>
    `;
  } catch (err) {
    div.innerHTML = "<h3>Something went Wrong</h3>";
  }
};
