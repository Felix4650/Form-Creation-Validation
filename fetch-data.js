// Step 1: Create the async function
async function fetchUserData() {

    // Step 2: API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // Step 3: Select container
    const dataContainer = document.getElementById('api-data');

    try {
        // Step 4: Fetch data
        const response = await fetch(apiUrl);
        const users = await response.json();

        // Step 5: Clear "Loading…" text
        dataContainer.innerHTML = '';

        // Step 6: Create <ul>
        const userList = document.createElement('ul');

        // Step 7: Loop users and append names
        users.forEach(user => {
            const li = document.createElement('li');
            li.textContent = user.name;
            userList.appendChild(li);
        });

        // Step 8: Append the list
        dataContainer.appendChild(userList);

    } catch (error) {
        // Step 9: Handle errors
        dataContainer.innerHTML = '';
        dataContainer.textContent = 'Failed to load user data.';
    }
}

// Step 10: Run after page loads
document.addEventListener('DOMContentLoaded', fetchUserData);
