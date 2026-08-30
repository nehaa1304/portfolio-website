import ServicePageTemplate from "../../../components/ServicePageTemplate";

export default function BrandingPage() {
  return (
    <ServicePageTemplate
      title="BRANDING"
      description="Building memorable brand identities that resonate with your audience and stand the test of time."
      listItems={[
        "Logo design",
        "Color palette",
        "Typography system",
        "Brand guidelines",
        "Visual identity",
        "Social media assets"
      ]}
    />
  );
}
