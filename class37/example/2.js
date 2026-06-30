// . Home Page (index.html)
// Ye aapki app ka entrance hai.

// Top Pe: Aik stylish navigation bar (Home, Favorites).

// Beech Mein: Aik bada sa heading "Find Your Favorite Food".

// Cards Ka Grid: Yahan 6 ya 8 cards honge (Tailwind ki madad se).

// Har card mein recipe ki photo, title, aur aik "View Details" button hoga.

// Mindset: Jab aap kisi card par click karein gi, toh JS ka kaam shuru hoga jo us recipe ki ID memory mein save kar ke aapko doosre page par le jaye ga.

// 2. Details Page (recipe-details.html)
// Ye page hamesha dynamic hoga. Iska matlab hai ke iska layout aik hi rahe ga, lekin content badalta rahe ga.

// Left Side: Badi image (e.g., Biryani ki photo).

// Right Side:

// Recipe ka Title.

// Ingredients ki list (Bullet points mein).   

// "Add to Favorites" ka dil (heart) wala button.

// Neeche: Steps ("How to cook").

// Mindset: Ye page load hote hi "pichli memory" se data uthaye ga. Agar memory mein 'Biryani' hai toh Biryani dikhaye ga, agar 'Pasta' hai toh Pasta.

// 3. Favorites Page (favorites.html)
// Ye user ka apna personal corner hoga.

// Layout: Home page jaisa hi grid hoga, lekin sirf wahi cards nazar ayenge jo user ne "Details Page" par save kiye thay.

// Extra Feature: Har card ke kone mein aik "Remove" button hoga.

// Mindset: Ye page localStorage se sara saved data fetch kare ga aur use screen par render kare ga.

// Simple Logic Flow (Summary)
// Home: Click kiya → Recipe ID ko memory (localStorage) mein "Pathar ki lakeer" bana kar save kiya.

// Navigation: Browser ko recipe-details.html par bhej diya.

// Details: Page ne kaha, "Ruko! Pehle dekhne do memory mein kya hai". Memory se ID mili → Us ID ka sara masala (data) screen par chipka (DOM manipulation) diya.

// Aapka Next Step Kya Hona Chahiy?
// Abhi aap code ki fikar na karein. Pehle sirf Tailwind use kar ke in 3 pages ka aik "Static Layout" (sirf design) banayein. Jab design tayyar ho jaye ga, toh hum mil kar un mein "Rooh" (JavaScript) phoonkein gy taake wo aapas mein baat kar sakein.

// Kya ye visual idea aapka mindset banane mein help kar raha hai?