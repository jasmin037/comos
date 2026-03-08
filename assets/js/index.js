const NASA_API_KEY = "u3eOIbOrMxI1bkf7YB8wqiN1Wqcs677GIbeLLSxh";

const apodImage = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodExplanation = document.getElementById("apod-explanation");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const apodCopyright = document.getElementById("apod-copyright");
const dateInput = document.getElementById("apod-date-input");

async function fetchAPOD(date = "") {
  try {
    let url = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`;
    if (date) url += `&date=${date}`;

    const response = await fetch(url);
    const data = await response.json();

    apodTitle.textContent = data.title;
    apodExplanation.textContent = data.explanation;
    apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    apodDateInfo.textContent = data.date;
    apodMediaType.textContent = data.media_type;

    if (data.media_type === "image") {
      apodImage.src = data.url;
    }

    apodCopyright.textContent = data.copyright
      ? `© ${data.copyright}`
      : "© NASA";
  } catch (error) {
    console.error("APOD Error:", error);
  }
}

document.getElementById("load-date-btn").addEventListener("click", () => {
  fetchAPOD(dateInput.value);
});

document.getElementById("today-apod-btn").addEventListener("click", () => {
  fetchAPOD();
});

fetchAPOD();
const launchesGrid = document.getElementById("launches-grid");
const launchesCount = document.getElementById("launches-count");
const launchesCountMobile = document.getElementById("launches-count-mobile");

async function fetchLaunches() {
  try {
    const response = await fetch(
      "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10",
    );
    const data = await response.json();

    launchesGrid.innerHTML = "";

    launchesCount.textContent = `${data.results.length} Launches`;
    launchesCountMobile.textContent = data.results.length;

    data.results.forEach((launch) => {
      const launchCard = `
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 hover:border-blue-500/40 transition-all">
          <h4 class="font-bold mb-2">${launch.name}</h4>
          <p class="text-sm text-slate-400 mb-2">
            ${launch.launch_service_provider?.name || "Unknown Provider"}
          </p>
          <div class="text-sm text-slate-300 space-y-1">
            <p><i class="fas fa-calendar mr-2"></i>${new Date(launch.net).toUTCString()}</p>
            <p><i class="fas fa-map-marker-alt mr-2"></i>${launch.pad?.location?.name || "TBD"}</p>
            <p><i class="fas fa-rocket mr-2"></i>${launch.rocket?.configuration?.name || ""}</p>
          </div>
        </div>
      `;
      launchesGrid.innerHTML += launchCard;
    });
  } catch (error) {
    console.error("Launch Error:", error);
  }
}

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");
const planetsGrid = document.getElementById("planets-grid");

async function fetchPlanets() {
  try {
    const response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );

    const planets = await response.json();

    planetsGrid.innerHTML = "";

    planets.forEach((planet) => {
      const card = `
        <div class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-5 hover:border-blue-500/40 transition-all cursor-pointer">

          <h3 class="text-lg font-bold mb-3">
            ${planet.name}
          </h3>

          <p class="text-sm text-slate-400">
            Gravity: ${planet.gravity} m/s²
          </p>

          <p class="text-sm text-slate-400">
            Radius: ${planet.meanRadius} km
          </p>

        </div>
      `;

      planetsGrid.innerHTML += card;
    });
  } catch (error) {
    console.error("Planet Error:", error);
  }
}

fetchPlanets();

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const target = link.dataset.section;

    sections.forEach((section) => {
      section.classList.add("hidden");
    });

    document.getElementById(target).classList.remove("hidden");

    navLinks.forEach((l) => {
      l.classList.remove("bg-blue-500/10", "text-blue-400");
      l.classList.add("text-slate-300");
    });

    link.classList.add("bg-blue-500/10", "text-blue-400");
    link.classList.remove("text-slate-300");
  });
});
