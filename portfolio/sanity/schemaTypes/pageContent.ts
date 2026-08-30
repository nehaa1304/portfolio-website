export default {
  name: "pageContent",
  title: "Page Content",
  type: "document",
  fields: [
    {
      name: "pageName",
      title: "Page Name",
      type: "string",
      description: "Identifier for the page (e.g., 'home', 'about')",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "heading1",
      title: "Main Heading",
      type: "string",
    },
    {
      name: "heading2",
      title: "Secondary Heading",
      type: "string",
    },
    {
      name: "paragraph1",
      title: "Paragraph 1",
      type: "text",
    },
    {
      name: "paragraph2",
      title: "Paragraph 2",
      type: "text",
    },
    {
      name: "ctaText",
      title: "Call To Action Text",
      type: "string",
    }
  ],
};
