import type { Metadata } from "next";
import { Footer, Visit } from "../components/mag/Parts";
import { Drafting, First, Proof } from "../components/pages/East";
import "../pages-east.css";

export const metadata: Metadata = {
  title: "Dombivli East",
  description: "A new address from Swaminarayan Group in Dombivli East. Register your interest for plans, prices and a site visit.",
};

/**
 * The group's second project. No photographs or plans have been released, so the page draws the idea, shows
 * what the same team finished at Swaminarayan City, and asks visitors to register.
 */
export default function EastPage() {
  return (
    <main id="main" className="pg-east">
      <Drafting />
      <Proof />
      <First />
      <Visit
        title={
          <>
            Be the first
            <br />
            <em>to know.</em>
          </>
        }
        copy="Leave your details and a relationship manager will call you with plans, prices and availability for Dombivli East."
        project="Dombivli East"
      />
      <Footer />
    </main>
  );
}
