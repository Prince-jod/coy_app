
const { User, Swipe, Match } = require("../models/Association");
const sequelize = require("../config/db");

// Generate a different avatar for each user (placeholder image, needs internet)
// backgroundColor makes the picture solid so it looks good on the card
const getPhoto = (name) => {
  return `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(name)}&backgroundColor=ffd5dc,c0aede,b6e3f4,d1d4f9,ffdfbf`;
};

// User data
const people = [
  { name: "Rohan", age: 27, city: "Dehradun", bio: "This is the logged-in user.", interests: ["Coding", "Trekking"] },

  { name: "Aanya", age: 24, city: "Mussoorie", bio: "Books, rain and hot chocolate.", interests: ["Books", "Dogs", "Cafes"], likesYou: true },
  { name: "Kabir", age: 28, city: "Rishikesh", bio: "Weekend rafting guide and chai lover.", interests: ["Rafting", "Chai", "Guitar"] },
  { name: "Meera", age: 25, city: "Dehradun", bio: "Doctor by day, baker by night.", interests: ["Baking", "Yoga", "Travel"], likesYou: true },
  { name: "Arjun", age: 29, city: "Haridwar", bio: "Gym, gaming and good food.", interests: ["Gym", "Gaming", "Street food"] },
  { name: "Ishita", age: 23, city: "Nainital", bio: "Painter who collects postcards.", interests: ["Painting", "Postcards", "Lakes"] },
  { name: "Vihaan", age: 26, city: "Haldwani", bio: "Cricket fan and movie lover.", interests: ["Cricket", "Movies", "Biryani"] },
  { name: "Saanvi", age: 27, city: "Delhi", bio: "UX designer who loves coffee.", interests: ["Design", "Coffee", "Thrifting"], likesYou: true },
  { name: "Reyansh", age: 30, city: "Chandigarh", bio: "Runs marathons and loves desserts.", interests: ["Running", "Desserts", "Podcasts"] },
  { name: "Diya", age: 22, city: "Dehradun", bio: "Final-year student who loves dancing.", interests: ["Dancing", "Reels", "Momos"] },
  { name: "Aditya", age: 28, city: "Noida", bio: "Software engineer and cyclist.", interests: ["Coding", "Cycling", "Chess"] },
  { name: "Navya", age: 26, city: "Rishikesh", bio: "Yoga teacher and chai lover.", interests: ["Yoga", "Meditation", "Chai"], likesYou: true },
  { name: "Krish", age: 25, city: "Pune", bio: "Stand-up comedy and coffee lover.", interests: ["Comedy", "Coffee", "Bikes"] },
  { name: "Tara", age: 29, city: "Gurugram", bio: "Marketing lead who loves travelling.", interests: ["Travel", "Photography", "Wine"] },
  { name: "Ayaan", age: 24, city: "Mussoorie", bio: "Photographer chasing sunrise.", interests: ["Photography", "Hills", "Maggi"] },
  { name: "Myra", age: 23, city: "Dehradun", bio: "Fashion student and music lover.", interests: ["Fashion", "Thrifting", "Music"], likesYou: true },
  { name: "Dev", age: 31, city: "Delhi", bio: "Startup founder and football fan.", interests: ["Startups", "Football", "Tea"] },
  { name: "Kiara", age: 26, city: "Haridwar", bio: "Classical singer and Bollywood fan.", interests: ["Singing", "Bollywood", "Temples"] },
  { name: "Samar", age: 27, city: "Nainital", bio: "Hotel manager who loves hiking.", interests: ["Hiking", "Food", "Boating"] },
  { name: "Anika", age: 25, city: "Bengaluru", bio: "Data analyst and plant lover.", interests: ["Board games", "Plants", "Data"], likesYou: true },
  { name: "Ritvik", age: 28, city: "Mumbai", bio: "Film editor and movie lover.", interests: ["Films", "Editing", "Beach"] },
  { name: "Zoya", age: 24, city: "Dehradun", bio: "Poetry, pasta and long drives.", interests: ["Poetry", "Pasta", "Road trips"] },
  { name: "Neil", age: 29, city: "Chandigarh", bio: "Chef who loves cooking.", interests: ["Cooking", "Wine", "Jazz"] },
  { name: "Pari", age: 22, city: "Haldwani", bio: "Anime and sketching lover.", interests: ["Anime", "Sketching", "Maggi"] },
  { name: "Yash", age: 26, city: "Rishikesh", bio: "Adventure and camping lover.", interests: ["Adventure", "Camping", "Music"], likesYou: true },
  { name: "Riya", age: 27, city: "Delhi", bio: "Lawyer who loves debating.", interests: ["Debate", "Pizza", "Netflix"] },
  { name: "Aarush", age: 25, city: "Pune", bio: "Guitarist in a music band.", interests: ["Guitar", "Bands", "Bikes"] },
  { name: "Mahi", age: 24, city: "Mussoorie", bio: "Cafe owner who loves coffee.", interests: ["Coffee", "Cafes", "Sunsets"] },
  { name: "Lakshya", age: 30, city: "Dehradun", bio: "Fitness and trekking lover.", interests: ["Fitness", "Trekking", "History"] },
  { name: "Siya", age: 23, city: "Noida", bio: "Content creator and traveller.", interests: ["Reels", "Travel", "Skincare"], likesYou: true },
  { name: "Veer", age: 28, city: "Nainital", bio: "Travel blogger and mountain lover.", interests: ["Blogging", "Mountains", "Camping"] }
];

const seedUsers = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    // Check whether reset was requested
    const reset = process.argv.includes("--reset");

    const userCount = await User.count();

    // Do not insert duplicate users
    if (userCount > 0 && !reset) {
      console.log("Users already exist. Seed skipped.");
      return;
    }

    // Delete old data when reset is requested
    if (reset) {
      await Match.destroy({ where: {} });
      await Swipe.destroy({ where: {} });
      await User.destroy({ where: {} });

      await sequelize.query("ALTER TABLE matches AUTO_INCREMENT = 1");
      await sequelize.query("ALTER TABLE swipes AUTO_INCREMENT = 1");
      await sequelize.query("ALTER TABLE users AUTO_INCREMENT = 1");

      console.log("Old data deleted.");
    }

    // Insert all users
    const createdUsers = [];

    for (const person of people) {
      const user = await User.create({
        name: person.name,
        age: person.age,
        city: person.city,
        bio: person.bio,
        interests: person.interests,
        photo: getPhoto(person.name)
      });

      createdUsers.push(user);
    }

    // First user is our logged-in user
    const currentUser = createdUsers[0];

    // Add Likes from other users to the logged-in user
    let likesCount = 0;

    for (let i = 1; i < people.length; i++) {
      if (people[i].likesYou) {
        await Swipe.create({
          from_user_id: createdUsers[i].id,
          to_user_id: currentUser.id,
          action: "Like"
        });

        likesCount++;
      }
    }

    console.log("Users added successfully!");
    console.log("Logged-in user id:", currentUser.id, "(if it is not 1, set CURRENT_USER_ID in .env)");
    console.log("Total users:", createdUsers.length);
    console.log("Profiles who already liked you:", likesCount);

  } catch (error) {
    console.log("Seed Error:", error);
  } finally {
    await sequelize.close();
  }
};

seedUsers();