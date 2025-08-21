  // Simulated product database
  const products = {
    actilife: {
      name: "ActiLife Premium",
      category: "Supplements",
      image: "img/actilife.jpg",
      price: "Ghc200.00",
      description: "A complete nutritional supplement to boost vitality."
    },
    amoxicillin: {
      name: "Amoxicillin Pro",
      category: "Antibiotics",
      image: "img/amoxicillin.jpg",
      price: "Ghc150.00",
      description: "Effective treatment for bacterial infections."
    },
    aspirin: {
      name: "Aspirin Plus",
      category: "Pain Relief",
      image: "img/aspirin.jpg",
      price: "Ghc200.00",
      description: "Aspirin is a time-tested pain reliever that also serves as an anti-inflammatory and antipyretic (fever reducer). In low doses, it is used to reduce the risk of heart attack and stroke by preventing blood clots. It helps relieve pain from headaches, muscle aches, and arthritis. Aspirin is not recommended for children and should be taken with food to minimize gastric irritation."
    },
    "vitam-c": {
      name: "Premium Vitam-c",
      category: "Vitamins",
      image: "img/vitam-c.webp",
      price: "Ghc150.00",
      description: "Vitamin C, also known as ascorbic acid, supports the immune system and helps the body fight infections like the common cold. It is an antioxidant that aids in tissue repair, skin health, and iron absorption. Regular intake of vitamin C can reduce the duration and severity of cold symptoms and support overall wellness."

    },
    paracetamol: {
      name: "Premium Paracetamol",
      category: "Pain Relief",
      image: "img/paracetamol.webp",
      price: "Ghc200.00",
      description: "Paracetamol is a widely used over-the-counter medication for relieving mild to moderate pain and reducing fever. It is effective against headaches, muscle aches, backaches, arthritis, and menstrual cramps. Known for its gentle action on the stomach, it's suitable for people who cannot tolerate nonsteroidal anti-inflammatory drugs (NSAIDs). Paracetamol works by inhibiting the production of pain and fever-causing chemicals in the brain."

    },
     ibuprofen: {
      name: "Premium Ibuprofen",
      category: "Pain Relief",
      image: "img/ibuprofen.png",
      price: "Ghc200.00",
      description: "Ibuprofen is a nonsteroidal anti-inflammatory drug (NSAID) used to relieve pain, reduce inflammation, and bring down fever. It is commonly used for toothaches, muscle pain, arthritis, and menstrual cramps. It works by blocking enzymes involved in inflammation, offering fast and lasting relief. It should be taken with food to avoid stomach upset.",

    },
     diclofenac: {
      name: "Premium Diclofenac",
      category: "Pain Relief",
      image: "img/diclofenac.png",
      price: "Ghc200.00",
      description: "Diclofenac is a powerful NSAID used to treat moderate pain, especially from inflammatory conditions such as arthritis, migraines, and joint pain. It is also effective in treating post-surgical pain. It works by reducing substances in the body that cause pain and inflammation. Available in tablet, gel, and injection form, diclofenac offers targeted and effective relief."

    },
     diphenhydramine: {
      name: "Premium Diphenhydramine",
      category: "Cold and Flu",
      image: "img/diphenhydramine.png",
      price: "Ghc200.00",
      description: "Diphenhydramine is an antihistamine used to relieve symptoms of allergy, hay fever, and the common cold. These symptoms include sneezing, runny nose, itchy eyes, and cough. It is also effective in managing nausea, motion sickness, and insomnia. Diphenhydramine provides fast-acting relief by blocking the action of histamines in the body."

    },
     loratadine: {
      name: "Premium Loratadine",
      category: "Cold and Flu",
      image: "img/lora.webp",
      price: "Ghc200.00",
      description: "Loratadine is a non-drowsy antihistamine that treats allergic symptoms like sneezing, runny nose, and itchy eyes. It is ideal for treating seasonal allergies or hay fever and provides 24-hour relief without causing drowsiness. It is safe for daily use and helps improve breathing and comfort during allergy flare-ups."

    },
     pseudoephedrine: {
      name: "Premium Pseudoephedrine",
      category: "Cold and Flu",
      image: "img/paracetamol.webp",
      price: "Ghc200.00",
      description: "Pseudoephedrine is a powerful decongestant that relieves nasal and sinus congestion caused by colds, allergies, or hay fever. It works by shrinking the blood vessels in the nasal passages, allowing easier breathing. Often combined with antihistamines in cold medications, pseudoephedrine offers fast and effective relief from stuffy nose symptoms."

    },
     azithromycin: {
      name: "Premium Azithromycin",
      category: "Antibiotics",
      image: "img/azithromycin.jpg",
      price: "Ghc200.00",
      description: "Azithromycin is a broad-spectrum antibiotic used to treat various bacterial infections including respiratory infections, ear infections, skin infections, and sexually transmitted diseases. It works by stopping the growth of bacteria. Azithromycin is taken once daily and is known for its long-lasting effects and high compliance due to short treatment courses."

    },
     paracetamol: {
      name: "Premium Paracetamol",
      category: "Antibiotics",
      image: "img/metronidazole.jpg",
      price: "Ghc200.00",
      description: "Metronidazole is an antibiotic and antiprotozoal medication effective against anaerobic bacteria and certain parasites. It is used to treat infections of the stomach, liver, skin, joints, and respiratory tract. It's also used in dental infections and gynecological conditions. Metronidazole works by disrupting the DNA of microbial cells, leading to their death."

    },
     ciproflox: {
      name: "Premium Ciprofloxacin",
      category: "Antibiotics",
      image: "img/ciproflox.png",
      price: "Ghc200.00",
      description: "Ciprofloxacin is a fluoroquinolone antibiotic that treats a wide range of bacterial infections, including urinary tract infections, respiratory infections, and gastrointestinal infections. It works by inhibiting enzymes essential for bacterial DNA replication. Ciprofloxacin is known for its effectiveness and rapid action, making it suitable for both mild and severe"

    },
     angelherbal: {
      name: "Premium Herbal",
      category: "Herbal",
      image: "img/angelherbal.jpg",
      price: "Ghc200.00",
      description: "Angel Herbal Mixture is a natural herbal tonic formulated to detoxify the body, boost the immune system, and improve overall vitality. It is traditionally used for managing malaria symptoms, general body weakness, and blood purification. Its blend of natural herbs promotes wellness and energy restoration."

    },
     masada: {
      name: "Premium Herbal",
      category: "Herbal",
      image: "img/masada.png",
      price: "Ghc200.00",
      description: "Masada Herbal Mixture is a trusted herbal remedy that supports digestive health and strengthens the body's natural defenses. It is known for relieving stomach discomfort, cleansing the system, and providing energy. Its natural formulation makes it a popular option for maintaining wellness in a gentle and holistic way."

    },
     mighty: {
      name: "Premium Herbal",
      category: "Herbal",
      image: "img/mighty.jpg",
      price: "Ghc200.00",
      description: "Paracetamol is a widely used over-the-counter medication for relieving mild to moderate pain and reducing fever. It is effective against headaches, muscle aches, backaches, arthritis, and menstrual cramps. Known for its gentle action on the stomach, it's suitable for people who cannot tolerate nonsteroidal anti-inflammatory drugs (NSAIDs). Paracetamol works by inhibiting the production of pain and fever-causing chemicals in the brain."

    },
   
  };

  // Get product ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

 // console.log("Loaded Product ID:", productId);

  // Check if product exists and populate the page
  if (productId && products[productId]) {
    const product = products[productId];
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-category").textContent = product.category;
    document.getElementById("product-image").src = product.image;
    document.getElementById("product-description").textContent = product.description;
    document.getElementById("product-price").textContent = product.price;
  } else {
    document.getElementById("product-view").innerHTML = "<h2>Product not found!</h2>";
  };

  function showform(formId){ //showform for showing the for and formid used to capture the form to be displayed //using the query selector to get all the document in the forbox class
    document.querySelectorAll(".form-box").forEach(form=> form.classList.remove("active"));//for each method to iterate through all the element //for each element remove the active class with the remove method
    document.getElementById(formId).classList.add("active");//now we slect the element with the id matchin the form id paremeterand add the active class to the element using the class id.this way only the form with the matchin id will be displayed

  };