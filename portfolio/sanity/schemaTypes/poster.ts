export default {
  name: "poster",
  title: "Posters",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "image",
      title: "Image Upload",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "year",
      title: "Year",
      type: "string",
    },
    {
      name: "language",
      title: "Language",
      type: "string",
    },
    {
      name: "genre",
      title: "Genre",
      type: "string",
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Film Poster Design", value: "Film Poster Design" },
          { title: "Branding Identity", value: "Branding Identity" },
          { title: "Motion Graphics", value: "Motion Graphics" },
          { title: "Poster Design", value: "Poster Design" },
        ],
      },
      initialValue: "Film Poster Design",
    },
  ],
};
