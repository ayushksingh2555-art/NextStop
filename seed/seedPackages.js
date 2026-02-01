const mongoose = require("mongoose");
const Package = require("../models/package");

mongoose.connect("mongodb://127.0.0.1:27017/tourDB")
.then(() => console.log("Connected to DB"))
.catch(err => console.log(err));

const packages = [
    {
        name: "Goa Beach Paradise",
        price: 8500,
        location: "Goa, India",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
        description: "Experience golden beaches, nightlife, water sports, and peaceful sunsets."
    },
    {
        name: "Manali Adventure Trip",
        price: 12000,
        location: "Manali, Himachal",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
        description: "Snow mountains, rivers, adventure sports and scenic beauty."
    },
    {
        name: "Kashmir Heaven Tour",
        price: 16000,
        location: "Srinagar, Kashmir",
        image: "https://images.unsplash.com/photo-1716099795443-7f50c65a0880?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8S2FzaG1pciUyMEhlYXZlbiUyMFRvdXJ8ZW58MHx8MHx8fDA%3D",
        description: "Dal Lake, snow peaks, gardens, and breathtaking landscapes."
    },
    {
        name: "Jaipur Royal Tour",
        price: 9000,
        location: "Jaipur, Rajasthan",
        image: "https://plus.unsplash.com/premium_photo-1697730286559-98b1a193eef6?auto=format&fit=crop&w=900&q=80",
        description: "Visit forts, palaces, culture and enjoy Rajasthani cuisine."
    },
    {
        name: "Kerala Backwaters",
        price: 14000,
        location: "Alleppey, Kerala",
        image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=900&q=80",
        description: "Houseboats, lush greenery, wildlife and traditional food."
    },
    {
        name: "Andaman Blue Ocean Tour",
        price: 22000,
        location: "Port Blair, Andaman",
        image: "https://media.istockphoto.com/id/2240429285/photo/tropical-sea-scenery-on-viewpoint-phuket-thailand.webp?a=1&b=1&s=612x612&w=0&k=20&c=WKuVWy0xV3RG9gTFe_iVWjDQr0Ji8L6zVivfQeIVYNI=",
        description: "Turquoise waters, scuba diving, marine life and pristine beaches."
    },
    {
        name: "Leh Ladakh Bike Trip",
        price: 25000,
        location: "Ladakh, India",
        image: "https://images.unsplash.com/photo-1701599347330-f01207c56ca5?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TGVoJTIwTGFkYWtoJTIwQmlrZSUyMFRyaXB8ZW58MHx8MHx8fDA%3D",
        description: "High passes, Pangong lake, Nubra valley and mountain adventure."
    },
    {
        name: "Darjeeling Hill Tour",
        price: 11000,
        location: "Darjeeling, West Bengal",
        image: "https://plus.unsplash.com/premium_photo-1697730344864-c43a8e2dce21?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGFyamVlbGluZyUyMEhpbGwlMjBUb3VyfGVufDB8fDB8fHww",
        description: "Tea gardens, toy train, mountain views and cool climate."
    },
    {
        name: "Rishikesh Adventure Tour",
        price: 8000,
        location: "Rishikesh, Uttarakhand",
        image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=900&q=80",
        description: "River rafting, camping, yoga and serene Ganga ghats."
    },
    {
        name: "Mumbai City Tour",
        price: 7000,
        location: "Mumbai, Maharashtra",
        image: "https://media.istockphoto.com/id/2210098991/photo/chhatrapati-shivaji-maharaj-terminus-at-dusk-in-mumbai-illuminated-with-victorian-elegance.webp?a=1&b=1&s=612x612&w=0&k=20&c=-kUiM53QnDzQPH3-hSMKAGcnhursJoTl3r_DsDJGiOk=",
        description: "Explore city life, Marine Drive, Gateway of India and Bollywood spots."
    },
    {
        name: "Delhi Heritage Tour",
        price: 6000,
        location: "Delhi, India",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
        description: "Visit monuments, street food and India's rich history."
    },
    {
        name: "Udaipur Lake City Tour",
        price: 10000,
        location: "Udaipur, Rajasthan",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80",
        description: "Beautiful lakes, palaces and romantic scenic views."
    },
    {
        name: "Singapore Family Trip",
        price: 55000,
        location: "Singapore",
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80",
        description: "Universal Studios, Marina Bay Sands, Night Safari and modern attractions."
    },
    {
        name: "Dubai Luxury Tour",
        price: 65000,
        location: "Dubai, UAE",
        image: "https://media.istockphoto.com/id/2215841553/photo/tourists-on-top-of-luxury-boat-sailing-in-sea.webp?a=1&b=1&s=612x612&w=0&k=20&c=PAv3DdKZ-38kNn3HMpnsZay3PARt82ILMrybGjGdN00=",
        description: "Desert safari, Burj Khalifa, luxury malls and modern experiences."
    },
    {
        name: "Thailand Beach Escape",
        price: 35000,
        location: "Phuket, Thailand",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",
        description: "Island tours, nightlife, Thai food and white sand beaches."
    },
    {
        name: "Bali Honeymoon Trip",
        price: 48000,
        location: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
        description: "Romantic villas, waterfalls, temples and tropical nature."
    },
    {
        name: "Nepal Mountain Trek",
        price: 18000,
        location: "Pokhara, Nepal",
        image: "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=900&q=80",
        description: "Trekking, Himalayan views, lakes and peaceful nature."
    },
    {
        name: "Sri Lanka Cultural Tour",
        price: 30000,
        location: "Kandy, Sri Lanka",
        image: "https://plus.unsplash.com/premium_photo-1754258532136-3a194f4b76cd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U3JpJTIwTGFua2ElMjBDdWx0dXJhbCUyMFRvdXJ8ZW58MHx8MHx8fDA%3D",
        description: "Ancient temples, beaches and wildlife experiences."
    },
    {
        name: "Maldives Water Villa",
        price: 90000,
        location: "Maldives",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
        description: "Water villas, crystal blue water, luxury honeymoon."
    },
    {
        name: "Paris Romantic Tour",
        price: 120000,
        location: "Paris, France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
        description: "Eiffel Tower, museums, art, culture and romantic city vibes."
    }
];

async function seedData() {
    await Package.deleteMany();
    await Package.insertMany(packages);
    console.log("✔ 20 Tour Packages Inserted Successfully!");
    mongoose.connection.close();
}

seedData();
