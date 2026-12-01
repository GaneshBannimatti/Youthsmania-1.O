
import TeamCarousel from "./TeamCarousel";

import nagaraj from "../assets/team/nagaraj.jpg";
import ganesh from "../assets/team/ganesh.jpg";
import sneha from "../assets/team/Sneha.jpg";
import shrikanth from "../assets/team/shrikanth.jpg";

// Add these image files to src/assets/team/
import sunita from "../assets/team/sunita.jpg";
import pallavi from "../assets/team/pallavi.jpg";
import rakshita from "../assets/team/Rakshita.jpg";
import bhoomika from "../assets/team/bhoomika.jpg";
import kavya from "../assets/team/kavya.jpg";
import raghu from "../assets/team/raghu.jpg";
import sanket from "../assets/team/sanket.jpg";
import shankar from "../assets/team/shankar.jpg";

export default function Team() {
  const members = [
    { id: "1", name: "Mr. Nagaraj B", role: "Association Coordinator", image: nagaraj },
    { id: "2", name: "Mr. Ganesh Bannimatti", role: "Association President", image: ganesh },
    { id: "3", name: "Miss. Sneha Marabannavar", role: "Association Vice President", image: sneha },
    { id: "4", name: "Mr. Shrikanth", role: "Faculty Coordinator", image: shrikanth },
    { id: "5", name: "Mrs. Sunita H", role: "Faculty Coordinator", image: sunita },
    { id: "6", name: "Mrs. Pallavi H", role: "Faculty Coordinator", image: pallavi },
    { id: "7", name: "Miss. Rakshita Halagatti", role: "Technical Coordinator", image: rakshita },
    { id: "8", name: "Miss. Bhoomika K", role: "Technical Coordinator", image: bhoomika },
    { id: "9", name: "Miss. Kavya M Angadi", role: "Technical Coordinator", image: kavya },
    { id: "10", name: "Mr. Raghavendra H", role: "Technical Coordinator", image: raghu },
    { id: "11", name: "Mr. Sanket Gangi", role: "Technical Coordinator", image: sanket },
    { id: "12", name: "Mr. Shankar", role: "Technical Coordinator", image: shankar },
  ];

  return (
    <section
      id="team"
      className="py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 text-white"
    >
      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-8 sm:mb-10">
        Our <span className="text-cyan-400">Team</span>
      </h2>

      <div className="max-w-6xl mx-auto flex justify-center">
        <TeamCarousel members={members} autoPlay={3000} />
      </div>
    </section>
  );
}
