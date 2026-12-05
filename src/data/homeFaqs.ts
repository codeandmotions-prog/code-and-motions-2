export type HomeFaq = {
  question: string;
  answer: string;
};

/**
 * Homepage FAQ. The answers reuse wording already published on the AI service
 * pages and the Contact page, so the homepage cannot disagree with them. The
 * same list feeds the visible accordion and the FAQPage structured data.
 */
export const homeFaqs: HomeFaq[] = [
  {
    question: "What is an AI agency?",
    answer:
      "An AI agency designs, builds and connects AI systems for other businesses: agents, chatbots, voice agents, automation and AI software. Code & Motions does that and also builds the websites, Shopify stores and software around them.",
  },
  {
    question: "What is the difference between an AI agent and a chatbot?",
    answer:
      "A chatbot mainly converses: it answers questions, usually from a body of content. An agent works toward a goal across several steps and can take actions in other systems. Many projects use both.",
  },
  {
    question: "How long does a first AI agent take?",
    answer:
      "A narrowly scoped first agent is typically a matter of weeks rather than days, with most of the time going into integrations and testing. We give a timeline once we have seen your systems and processes.",
  },
  {
    question: "How much does an AI project cost?",
    answer:
      "It depends on the number of systems connected, how many actions the agent can take, the approval flow and how much testing your risk level calls for. We scope a focused first version after a discovery conversation and give a written estimate.",
  },
  {
    question: "Is our data used to train the model?",
    answer:
      "That depends on the provider and the plan. Business API terms from the major providers commonly exclude customer data from training by default, but terms differ, so we check the terms for the model we select before any real data is used.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free consultation. We listen to your requirements and give an initial response and guidance. We reply within 24 hours, Monday to Saturday.",
  },
];
