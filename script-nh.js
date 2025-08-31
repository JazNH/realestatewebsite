document.addEventListener('DOMContentLoaded', function() {
    const buySellSelect = document.getElementById('buy-sell');
    const nextBtn = document.getElementById('next-btn');
    const firstFormContainer = document.getElementById('first-form-container'); // This is the "What would you like to do?" form container
    const secondFormContainer = document.getElementById('county-form-container');
    const thirdFormContainer = document.getElementById('city-form-container');
    const backBtn = document.createElement('button'); // Create back button dynamically
    
    // List of counties in NH (for buying) and their cities
    const countyCitiesMap = {
      "Belknap": ["Laconia", "Gilford", "Meredith"],
      "Carroll": ["Conway", "North Conway", "Tamworth"],
      "Cheshire": ["Keene", "Swanzey", "Harrisville"],
      "Coos": ["Berlin", "Lancaster", "Jefferson"],
      "Grafton": ["Lebanon", "Hanover", "Plymouth"],
      "Hillsborough": ["Manchester", "Nashua", "Amherst"],
      "Merrimack": ["Concord", "Bow", "Henniker"],
      "Rockingham": ["Portsmouth", "Salem", "Exeter"],
      "Strafford": ["Dover", "Rochester", "Somersworth"],
      "Sullivan": ["Claremont", "Newport", "Charlestown"]
    };
    
    let selectedCounties = [];
    let selectedCities = [];
    
    // Add Back button functionality
    backBtn.textContent = 'Back';
    backBtn.classList.add('back-btn');
    backBtn.style.display = 'none'; // Hidden initially
    
    document.body.appendChild(backBtn); // Append back button to the body
    
    // Event listener for "Next" button click
    nextBtn.addEventListener('click', function(event) {
      event.preventDefault();
      
      const selectedOption = buySellSelect.value;
      
      // Hide the "What would you like to do?" form
      firstFormContainer.style.display = 'none';
      
      if (selectedOption === "sell") {
        createSellForm();
      } else if (selectedOption === "buy") {
        createCountyForm();
      }
    
      // Show the next form (county form for "buy" or sell form for "sell")
      secondFormContainer.style.display = "block"; // Show the next form
      backBtn.style.display = 'block'; // Show back button after form submission
      
      // Disable the "Next" button after form submission
      nextBtn.disabled = true;
    });
    
    // Function to create the sell form
    /*function createSellForm() {
      const sellFormHtml = `
        <h3>Where is your home currently located?</h3>
        <div class="question">
          <label for="city">Select a city in New Hampshire</label>
          <select id="city" name="city" required>
            <option value="" disabled selected>Select a city</option>
            ${nhCities.map(city => `<option value="${city}">${city}</option>`).join('')}
          </select>
        </div>
        <button type="button" class="submit-btn" id="sell-next-btn">Next</button>
      `;
      secondFormContainer.innerHTML = sellFormHtml;
    
      const sellNextBtn = document.getElementById('sell-next-btn');
      sellNextBtn.addEventListener('click', handleSellFormSubmit);
    }*/
    
    function handleSellFormSubmit(e) {
      e.preventDefault();
      // Handle submission of the sell form (city selection)
      console.log("Sell form submitted");
      // You could proceed with further steps or form submission
    }
    
    // Function to create the County form with checkboxes
    function createCountyForm() {
      const buyFormHtml = `
        <h2>Where would you like to buy in New Hampshire?</h2>
        <div class="question">
          <p>Select counties (you can choose multiple):</p>
          ${Object.keys(countyCitiesMap).map(county => `
            <div class="checkbox-option">
              <input type="checkbox" id="${county}" name="counties" value="${county}">
              <label for="${county}">${county}</label>
            </div>
          `).join('')}
        </div>
        <button type="button" class="submit-btn" id="county-submit-btn">Next</button>
      `;
      secondFormContainer.innerHTML = buyFormHtml;
    
      const submitBtn = document.getElementById('county-submit-btn');
      submitBtn.addEventListener('click', handleCountyFormSubmit);
    }
    
    function handleCountyFormSubmit(e) {
      e.preventDefault();
    
      selectedCounties = Array.from(document.querySelectorAll('input[name="counties"]:checked'))
        .map(checkbox => checkbox.value);
    
      console.log("Selected Counties: ", selectedCounties);
    
      // Hide the county form and show the city form
      secondFormContainer.style.display = "none"; // Hide county form
      createCityForm(); // Create and display the city form
    }
    
    // Function to create the City form (third form) using checkboxes
    function createCityForm() {
      const cities = getCitiesForSelectedCounties();
    
      const cityFormHtml = `
      <h2>Which city would you like to buy in?</h2>
      <div class="question">
          <p>Select cities (you can choose multiple):</p>
          ${cities.map(city => `
          <div class="checkbox-option">
              <input type="checkbox" id="${city}" name="cities" value="${city}">
              <label for="${city}">${city}</label>
          </div>
          `).join('')}
      </div>
      <button type="button" class="submit-btn" id="city-submit-btn">Submit</button>
      `;
      
      thirdFormContainer.innerHTML = cityFormHtml;
      thirdFormContainer.style.display = "block"; // Show city form
    
      // Add handler for city selection submit
      const citySubmitBtn = document.getElementById('city-submit-btn');
      citySubmitBtn.addEventListener('click', handleCityFormSubmit);
    }
    
    function handleCityFormSubmit(e) {
      e.preventDefault();
      selectedCities = Array.from(document.querySelectorAll('input[name="cities"]:checked'))
        .map(checkbox => checkbox.value);
      
      console.log("Selected Cities:", selectedCities);
      
      // Hide the city form and display summary form with the gathered selections
      thirdFormContainer.style.display = 'none'; // Hide city form
      createSummaryForm(); // Create and display the summary form
    }
    
    // Function to create the summary form with the user's selections
    function createSummaryForm() {
        const summaryFormHtml = `
        <div class="summary-section">
            <h1>Hello, so you want to ${buySellSelect.value} within ${selectedCounties.join(", ")} in ${selectedCities.join(", ")}.</h1>
        </div>
        <div class="info-section">
            <h2>Let's get some info about your future home!</h2>
            <div class="question">
            <label for="beds">How many beds?</label>
            <input type="number" id="beds" name="beds" required min="1" placeholder="Enter a number" />
            </div>
            <button type="button" class="submit-btn" id="submit-beds-btn">Submit</button>
        </div>
        `;
        thirdFormContainer.innerHTML = summaryFormHtml;
        thirdFormContainer.style.display = 'block'; // Show summary form
    
        // Add handler for the beds form submission
        const submitBedsBtn = document.getElementById('submit-beds-btn');
        submitBedsBtn.addEventListener('click', handleBedsFormSubmit);
    }
  
  
    
    function handleBedsFormSubmit(e) {
      e.preventDefault();
      const numberOfBeds = document.getElementById('beds').value;
      console.log(`User wants a home with ${numberOfBeds} beds.`);
    
      // Do something with the number of beds value
      // You can send the data to the server, display a final message, etc.
    }
    
    // Helper function to get the cities for selected counties
    function getCitiesForSelectedCounties() {
      let cities = [];
      selectedCounties.forEach(county => {
        cities = cities.concat(countyCitiesMap[county]);
      });
      return cities;
    }
    
    // Add functionality to the back button
    backBtn.addEventListener('click', function() {
      // Show the first form again (the "What would you like to do?" section)
      firstFormContainer.style.display = 'block'; 
      secondFormContainer.style.display = 'none'; // Hide county form
      thirdFormContainer.style.display = 'none'; // Hide city form
      
      // Hide the back button after going back to the first form
      backBtn.style.display = 'none';
    });
  });
  