const apiURL = "https://jsonplaceholder.typicode.com/users";
const userContainer = document.getElementById("user-container");
const errorMessage = document.getElementById("error-message");
const loading = document.getElementById("loading");
async function fetchUsers() {
  try {
    userContainer.innerHTML = ""; 
    errorMessage.textContent = ""; 
    loading.style.display = "block"; 
    const response = await fetch(apiURL);
    if (!response.ok) {
      throw new Error(`Network error: ${response.status}`);
    }
    const users = await response.json();
    loading.style.display = "none";

    users.forEach(user => {
      const userCard = document.createElement("div");
      userCard.classList.add("user-card");
      userCard.innerHTML = `
        <h3>${user.name}</h3>
        <p><b>Email:</b> ${user.email}</p>
        <p><b>Phone:</b> ${user.phone}</p>
        <p><b>City:</b> ${user.address.city}</p>
      `;
      userContainer.appendChild(userCard);
    });
  } catch (error) {
    loading.style.display = "none"; 
    errorMessage.textContent = "Failed to fetch data. " + error.message;
  }
}
fetchUsers();
