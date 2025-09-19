const users = [
  {
    name: "amisha rathore",
    pic: "https://i.pravatar.cc/300?img=47",
    bio: "silent chaos in a loud world 🖤 | not for everyone",
  },
  {
    name: "arjun mehra",
    pic: "https://i.pravatar.cc/300?img=32",
    bio: "dream big, hustle harder 🚀",
  },
  {
    name: "sanya kapoor",
    pic: "https://i.pravatar.cc/300?img=12",
    bio: "coffee ☕ + books 📚 = happiness",
  },
  {
    name: "rahul verma",
    pic: "https://i.pravatar.cc/300?img=68",
    bio: "exploring life, one step at a time 🌍",
  },
  {
    name: "priya sharma",
    pic: "https://i.pravatar.cc/300?img=24",
    bio: "smile often, love always 💖",
  },
  {
    name: "vikram singh",
    pic: "https://i.pravatar.cc/300?img=15",
    bio: "fitness first 💪 | coder 👨‍💻",
  },
  {
    name: "isha gupta",
    pic: "https://i.pravatar.cc/300?img=56",
    bio: "music is my therapy 🎶✨",
  }
];



function createUserCard(arr) {
  arr.forEach(function (user) {

    // Create card container
    const card = document.createElement("div");
    card.classList.add("card");

    // Create image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    // Create blurred layer
    const blurredLayer = document.createElement("div");
    blurredLayer.classList.add("blurred-layer");

    // Create content container
    const content = document.createElement("div");
    content.classList.add("content");

    // Add heading (user name)
    const heading = document.createElement("h3");
    heading.textContent = user.name;
    heading.classList.add("heading");

    // Add paragraph (user bio)
    const para = document.createElement("p");
    para.textContent = user.bio;

    // Append content to card
    content.appendChild(heading);
    content.appendChild(para);

    card.appendChild(img);
    card.appendChild(content);
    card.appendChild(blurredLayer);

    // Append card to body (or another container like #app)
    document.querySelector(".cards").appendChild(card);
  });
}
createUserCard(users);
let inp=document.querySelector(".inp");
inp.addEventListener("input",function(){
  let Newusers=users.filter((user) => {
    return user.name.startsWith(inp.value);
  })
  
  document.querySelector(".cards").innerHTML="";
   if (Newusers.length > 0) {
    // Show filtered users
  } else {
    // Show "not found" message only if no users matched
    let msg = document.createElement("p");
    msg.textContent = "❌ No person with this name is found";
    msg.classList.add("not-found");
    document.querySelector(".cards").appendChild(msg);
  }
  createUserCard(Newusers);
});