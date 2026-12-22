import {
  About,
  Book,
  Footer,
  Gallery,
  Hero,
  Nav,
  Services,
  StickyCta,
  Vip,
  Workplace,
} from "@/components/sections";

export default function Home(): React.JSX.Element {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Workplace />
      <Services />
      <Gallery />
      <Vip />
      <Book />
      <Footer />
      <StickyCta />
    </>
  );
}
