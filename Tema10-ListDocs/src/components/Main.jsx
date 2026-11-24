import Articles from "./main/Articles";
import Documents from "./main/Documents";
import Intro from "./main/Intro";
import Socials from "./main/Social";

export default function Main() {
    return (
        <main>
            <Intro />
            <Documents />
            <Articles />
            <Socials />
        </main>
    );
}