import { useEffect, useState } from "react";
import axios from "axios";
import { Tabs, Tab } from "@mui/material";
import Section from "../Section/Section";
import Carousel from "../Carousel/Carousel";
import Card from "../Card/Card";

function SongsSection() {
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");

  useEffect(() => {
    axios.get("https://qtify-backend.labs.crio.do/songs")
      .then(res => setSongs(res.data));

    axios.get("https://qtify-backend.labs.crio.do/genres")
      .then(res => {
        setGenres([{ key: "all", name: "All" }, ...res.data.data]);
      });
  }, []);

  const filteredSongs =
    selectedGenre === "all"
      ? songs
      : songs.filter(song => song.genre.key === selectedGenre);

  return (
    <Section title="Songs" hideToggle>
      <Tabs
        value={selectedGenre}
        onChange={(_, value) => setSelectedGenre(value)}
        textColor="inherit"
        indicatorColor="primary"
      >
        {genres.map((genre) => (
          <Tab
            key={genre.key}
            value={genre.key}
            label={genre.name}
          />
        ))}
      </Tabs>

      <Carousel
        items={filteredSongs}
        renderItem={(song) => (
          <Card data={song} type="song" />
        )}
      />
    </Section>
  );
}

export default SongsSection;
