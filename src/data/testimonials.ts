// Testimonials shown in SEQ // EVAL. To add one: fill a TODO slot or copy an object.
// `avatar` picks the placeholder bust ("male" | "female"); set `photo` (e.g. "/testimonials/name.webp") to use a real image instead.
// Entries with an empty `quote` only render in `npm run dev`, never in production.

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: "male" | "female";
  photo?: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: "Mayank has been a genuinely reliable developer to work with. His work speaks for itself, and I particularly value his honest product insights and ability to take ownership from start to finish. Looking forward to building and achieving more together!",
    author: "Vijay Kulkarni",
    role: "FOUNDER, DILIGENT GROWTH",
    avatar: "male",
  },
  {
    quote: "We worked on an e-commerce website with Mayank. Since the beginning of the project until the hand-over his confidence was always shining. He executed every single design, even the complex ones, and despite the limitations of Shopify found solutions to every bottleneck and always had a can-do attitude. He was really understanding despite the delays and feedback from the client. We really appreciate how organised he was, especially with the handover. And the execution was just how we hoped for. Looking forward to working on more exciting and challenging projects with him.",
    author: "Tanvi Dhanecha",
    role: "FOUNDER, ONMO DESIGN CO.",
    avatar: "female",
  },
];
