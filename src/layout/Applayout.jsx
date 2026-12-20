import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import Landing from "../sections/Landing";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import Nav from "../components/Nav";

function Applayout() {
  return <><Nav /><main><Landing /><Skills /><Projects /><Contact /></main><Footer /></>;
}
export default Applayout;
