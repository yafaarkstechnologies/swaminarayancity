import type { Metadata } from "next";
import { Approach, Banquet, Day, Directory } from "../../components/pages/Club";
import { Footer, Visit } from "../../components/mag/Parts";
import "../../pages-club.css";

export const metadata: Metadata = {
  title: "The Clubhouse at Swaminarayan City",
  description:
    "The clubhouse at Swaminarayan City, Dombivli West, is built and open: lobby, cinema, fitness club, spa, games, music room, children’s play room, library, dance studio, banquet hall and the Hidden Oak restaurant. See every room in photographs taken on site.",
};

/**
 * The clubhouse, told as a visit: walking in from the towers to the chandelier, a day spent in its rooms
 * from the library desks at half past nine to a late table at Hidden Oak, the banquet hall's lights coming
 * up, and a directory of every room and every photograph.
 */
export default function ClubhousePage() {
  return (
    <main id="main" className="pg-club">
      <Approach />
      <Day />
      <Banquet />
      <Directory />
      <Visit
        title={
          <>
            Photos are good.
            <br />
            <em>Being there is better.</em>
          </>
        }
        copy="Book a tour of the clubhouse. Sit in the cinema, try the gym, and see the homes at Tower Calista while you are here."
        project="Swaminarayan City"
        photo="182157"
      />
      <Footer />
    </main>
  );
}
