import type { Metadata } from "next";
import { Faq, Footer, Visit } from "../../components/mag/Parts";
import { Plans, Receipt, Rise, Round } from "../../components/pages/Homes";
import { faqs, homeTypes } from "../../lib/site";
import "../../pages-homes.css";

export const metadata: Metadata = {
  title: "Homes & Prices at Swaminarayan City",
  description:
    "1, 2 and 3 BHK homes at Tower Calista, Swaminarayan City, Dombivli West, from ₹44.99 Lacs*. River views, a clubhouse that is built and open, and a railway station inside the township.",
};

/**
 * The homes page rises up the tower to the view and the price, opens the three homes as panels, turns the
 * home's rooms past on a ring, and prints what comes with the address as a receipt.
 */
export default function HomesPage() {
  return (
    <main id="main" className="pg-homes">
      <Rise price="₹44.99 L*" />
      <Plans plans={homeTypes} />
      <Round />
      <Receipt />
      <div className="over" data-ground="light">
        <Faq items={faqs.slice(0, 2).concat(faqs.slice(4))} />
      </div>
      <Visit
        title={
          <>
            Get today’s
            <br />
            <em>price.</em>
          </>
        }
        copy="Share your number and a relationship manager will call with floor plans, current prices, offers and availability at Tower Calista."
        project="Swaminarayan City"
        photo="175954"
      />
      <Footer />
    </main>
  );
}
