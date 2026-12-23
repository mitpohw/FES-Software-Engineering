/**console.log("Fetching user data...");
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(user => {
    console.log("User data:", user);
  })
  .catch(error => {
    console.error("Error fetching user data:", error);
  });
  */
 fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to fetch user data");
    }
    return response.json();
  })
  .then(user => {
    console.log("User data:", user);
  })
  .catch(error => {
    console.error("Error fetching user data:", error);
  });
