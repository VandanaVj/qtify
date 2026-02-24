import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import SongsSection from "./components/SongsSection/SongsSection";
import Grid from "./components/Grid/Grid";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <Section
  title="Top Albums"
  apiUrl="https://qtify-backend.labs.crio.do/albums/top"
/> */}





{/* <Section
  title="New Albums"
  apiUrl="https://qtify-backend.labs.crio.do/albums/new"
/> */}



<Section
  title="Top Albums"
  apiUrl="https://qtify-backend.labs.crio.do/albums/top"
/>

<Section
  title="New Albums"
  apiUrl="https://qtify-backend.labs.crio.do/albums/new"
/>

<Section
  title="Songs"
  apiUrl="https://qtify-backend.labs.crio.do/songs"
  isSongsSection
/>



    </>
  );
}

export default App;
