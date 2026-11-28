// ES6: const, let, arrow functions and template literals
let clicks = 0;

document.getElementById("greetBtn").addEventListener("click", () => {
    const name = document.getElementById("userName").value.trim();
    const greeting = document.getElementById("greeting");
    clicks++;

    greeting.textContent = name
        ? `Hello, ${name}! Welcome to JavaScript events.`
        : "Please enter your name.";
    document.getElementById("clickCount").textContent = clicks;
});

// Fetch API: request JSON data from a public API
document.getElementById("loadBtn").addEventListener("click", async () => {
    const status = document.getElementById("status");
    const postsBox = document.getElementById("posts");
    status.textContent = "Loading posts...";
    postsBox.replaceChildren();

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const posts = await response.json();

        // Destructure selected properties from each JSON object
        posts.forEach(({ title, body }) => {
            const article = document.createElement("article");
            article.className = "post";
            const heading = document.createElement("h3");
            const paragraph = document.createElement("p");
            heading.textContent = title;
            paragraph.textContent = body;
            article.append(heading, paragraph);
            postsBox.appendChild(article);
        });
        status.textContent = `Loaded ${posts.length} posts successfully.`;
    } catch (error) {
        status.textContent = `Unable to load data: ${error.message}`;
    }
});