import {
  About,
  Book,
  Footer,
  Gallery,
  Hero,
  Nav,
  Quote,
  Services,
  StickyCta,
  Vip,
} from "@/components/sections";

export default function Home(): React.JSX.Element {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Vip />
      <Quote />
      <Book />
      <Footer />
      <StickyCta />
    </>
  );
}
