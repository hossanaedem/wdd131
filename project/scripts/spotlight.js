
// Genuine Nigerian pageant titleholders featured on PoiseNaija.
// Their achievements are based on the sources linked in each profile.

const contestants = [
    {
        id: 1,
        name: "Chidimma Adetshina",
        title: "Miss Universe Nigeria 2024",
        state: "Represented Taraba State",
        interest: "representation",
        description: "Represented Nigeria at Miss Universe 2024, finishing as first runner-up. She also received the Miss Universe Africa and Oceania title.",
        image: "images/contestant-1.webp",
        source: "https://www.channelstv.com/2024/11/17/chidimma-adetshina-emerges-first-runner-up-at-miss-universe-2024/",
        sourceName: "Channels Television"
    },
    {
        id: 2,
        name: "Shatu Garko",
        title: "Miss Nigeria 2021",
        state: "From Kano State",
        interest: "culture",
        description: "Made history as the first hijab-wearing winner of Miss Nigeria. She has spoken about pursuing dreams without allowing cultural or religious differences to become barriers.",
        image: "images/contestant-2.webp",
        source: "https://guardian.ng/saturday-magazine/18-year-old-shatu-garko-crowned-2021-miss-nigeria/",
        sourceName: "The Guardian Nigeria"
    },
    {
        id: 3,
        name: "Ugochi Mitchel Ihezue",
        title: "Most Beautiful Girl in Nigeria 2017",
        state: "Represented Kebbi State",
        interest: "creative-arts",
        description: "Represented Nigeria at Miss World 2017. Her interests include traditional Nigerian dance, poetry, painting, and fine arts.",
        image: "images/contestant-3.webp",
        source: "https://www.missworld.com/contestants/2017/nigeria-2017",
        sourceName: "Miss World"
    }
];

// Select HTML elements
const profileGrid = document.querySelector("#profile-grid");
const searchInput = document.querySelector("#profile-search");
const categoryFilter = document.querySelector("#category-filter");
const favouritesOnly = document.querySelector("#favourites-only");
const profileCount = document.querySelector("#profile-count");

// Retrieve saved favourites from localStorage
let favourites = [];

try {
    const savedFavourites = JSON.parse(
        localStorage.getItem("poiseNaijaFavourites")
    );

    if (Array.isArray(savedFavourites)) {
        favourites = savedFavourites.filter((id) =>
            contestants.some((contestant) => contestant.id === id)
        );
    }
} catch (error) {
    favourites = [];
}

// Display profile cards
function displayProfiles(profiles) {

    if (profiles.length === 0) {
        profileGrid.innerHTML = `
            <p class="no-profiles">
                No profiles found. Try changing your search or filter.
            </p>
        `;

        profileCount.textContent = `No profiles found.`;
        return;
    }

    profileGrid.innerHTML = profiles.map((contestant) => {

        const isFavourite = favourites.includes(contestant.id);

        return `
            <article class="profile-card">

                <img
                    src="${contestant.image}"
                    alt="Portrait of ${contestant.name}"
                    loading="lazy"
                    width="600"
                    height="750">

                <div class="profile-card-content">

                    <p class="profile-state">${contestant.state}</p>

                    <h3>${contestant.name}</h3>

                    <p class="profile-title">
                        ${contestant.title}
                    </p>

                    <p class="profile-interest">
                        ${contestant.interest.replace("-", " ")}
                    </p>

                    <p class="profile-description">
                        ${contestant.description}
                    </p>

                    <a
                        class="profile-source"
                        href="${contestant.source}"
                        target="_blank"
                        rel="noopener noreferrer">
                        Source: ${contestant.sourceName}
                    </a>

                    <button
                        type="button"
                        class="favourite-button ${isFavourite ? "saved" : ""}"
                        data-id="${contestant.id}"
                        aria-pressed="${isFavourite}">

                        ${isFavourite ? "♥ Saved" : "♡ Add to Favourites"}

                    </button>

                </div>

            </article>
        `;
    }).join("");

    profileCount.textContent =
        `Showing ${profiles.length} of ${contestants.length} profiles.`;
}

// Search and filter profiles
function filterProfiles() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredProfiles = contestants.filter((contestant) => {

        const searchableText =
            `${contestant.name} ${contestant.title} ${contestant.state} ${contestant.interest} ${contestant.description}`.toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            contestant.interest === selectedCategory;

        const matchesFavourite =
            !favouritesOnly.checked ||
            favourites.includes(contestant.id);

        return matchesSearch && matchesCategory && matchesFavourite;
    });

    displayProfiles(filteredProfiles);
}

// Add or remove a favourite
function toggleFavourite(profileId) {

    if (favourites.includes(profileId)) {

        favourites = favourites.filter((id) => id !== profileId);

    } else {

        favourites.push(profileId);

    }

    localStorage.setItem(
        "poiseNaijaFavourites",
        JSON.stringify(favourites)
    );

    filterProfiles();
}

// Search event
searchInput.addEventListener("input", filterProfiles);

// Category filter event
categoryFilter.addEventListener("change", filterProfiles);

// Favourite filter event
favouritesOnly.addEventListener("change", filterProfiles);

// Handle favourite button clicks
profileGrid.addEventListener("click", (event) => {

    const favouriteButton = event.target.closest(".favourite-button");

    if (favouriteButton) {

        const profileId = Number(favouriteButton.dataset.id);

        toggleFavourite(profileId);
    }
});

// Display profiles when the page loads
filterProfiles();
