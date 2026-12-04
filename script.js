function showMessage() {
    alert("Welcome to Chhaya's Portfolio!");
}

async function getGitHubProfile() {
    try {
        const response = await fetch(
            "https://api.github.com/users/chhayavashisth1008-cmd"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch GitHub profile");
        }

        const profile = await response.json();

        console.log("GitHub Profile:", profile);
        console.log("Name:", profile.name);
        console.log("Repositories:", profile.public_repos);
        console.log("Followers:", profile.followers);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getGitHubProfile();
