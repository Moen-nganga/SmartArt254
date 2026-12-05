import TextPage from "../components/TextPage";

export default function Privacy() {
  return (
    <TextPage
      title="Privacy policy"
      intro="How SmartArt254 handles the information you share with us."
      sections={[
        {
          heading: "What we collect",
          body: "When you make a booking we collect your name, email address, phone number, the activity you want, your preferred date and the number of guests.",
        },
        {
          heading: "How we use it",
          body: "We use your details only to confirm your booking, plan your session and contact you about it. We do not sell your information.",
        },
        {
          heading: "Where it is stored",
          body: "Booking details are stored in a secure cloud database. Messages sent through WhatsApp are handled by WhatsApp under its own policy.",
        },
        {
          heading: "Cookies and analytics",
          body: "If you accept cookies, we use Google Analytics to learn which pages of our website people visit and how long they spend on them. This helps us improve the site. Google Analytics sets cookies in your browser and receives information such as the pages you view, your approximate location, and your browser and device type. It does not receive your name, email or booking details. If you choose No thanks, no analytics cookies are set and no analytics data is collected.",
        },
        {
          heading: "Changing your cookie choice",
          body: "We remember your choice on your device so we do not ask you again on every visit. To change it, clear this website's data in your browser settings and the cookie banner will appear the next time you visit.",
        },
        {
          heading: "Your choices",
          body: "You can ask us to correct or delete your details at any time by messaging us on WhatsApp.",
        },
      ]}
    />
  );
}