import GameClient from "../GameClient";
import MatchChrome from "./MatchChrome";
import MatchAudio from "./MatchAudio";
import "../ui/kit.css";
import "./match.css";

export const metadata = {
  title: "Animal Cup",
};

export default function MatchPage() {
  return (
    <>
      <GameClient />
      <MatchChrome />
      <MatchAudio />
    </>
  );
}
