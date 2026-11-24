import { useState, useEffect, useRef } from 'react';
import { Modal } from "./components/Modal"
import Form from './components/Form';
import CardsList from './components/CardsList';
import soundFile from '/images/audio.mp3';

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [playerData, setPlayerData] = useState(() =>
    JSON.parse(localStorage.getItem("player")) || {
      name: "",
      currLevel: 1,
      warnings: 0,
      timeLevels: [],
    }
  );

  const [timeLevel, setTimeLevel] = useState(30);

  const [timeLevels, setTimeLevels] = useState(() => {
    return JSON.parse(localStorage.getItem("player")) ? JSON.parse(localStorage.getItem("player")).timeLevels : [];
  });

  const [warnings, setWarnings] = useState(() => {
    return JSON.parse(localStorage.getItem("player")) ? JSON.parse(localStorage.getItem("player")).warnings : 0;
  });

  const [nextLevelBtn, setNextLevelBtn] = useState(false);
  const [levelModal, setLevelModal] = useState(false);

  const [level, setLevel] = useState(() => {
    return JSON.parse(localStorage.getItem("player")) ? JSON.parse(localStorage.getItem("player")).currLevel : 1;
  });
  const cardsNumber = (level * 2 + 2) / 2;

  const [docs, setDocs] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(true);

  const audioRef = useRef(new Audio(soundFile));
  const handlePlay = () => {
    audioRef.current.play();
    setIsSoundOn(false);
  };

  const handleStop = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsSoundOn(true);
  };

  const handleDisplayBtnByLevel = () => {
    setLevelModal(true);
    setNextLevelBtn(false);
  }

  const handleNewLevel = () => {
    setLevelModal(false);

    const updatedTimeLevels = [
      ...(playerData.timeLevels || []),
      30 - timeLevel
    ];

    setTimeLevels(updatedTimeLevels);

    const updatedPlayer = {
      name: playerData.name,
      currLevel: level + 1,
      warnings: warnings,
      timeLevels: updatedTimeLevels
    };

    localStorage.setItem('player', JSON.stringify(updatedPlayer));
    setPlayerData(updatedPlayer);
    setLevel(prevLevel => prevLevel + 1);
    setTimeLevel(30 - timeLevel < 3 ? 32 : 30);
    setWarnings(0);
  }

  const handleResetGame = () => {
    setLevel(1);
    setTimeLevel(30);
    setTimeLevels([]);
    setWarnings(0);
    setNextLevelBtn(false);
    setLevelModal(false);
    setHasWon(false);

    localStorage.removeItem("player");

    setPlayerData({
      name: "",
      currLevel: 1,
      warnings: 0,
      timeLevels: [],
    });
    setIsOpen(true);
  }

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Eroare la activare full screen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    if (timeLevel === 0 || playerData.name === "") return;

    if (!nextLevelBtn && !hasWon) {
      const timeout = setTimeout(() => {
        setTimeLevel(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timeout);
    }

  }, [timeLevel, playerData.name, nextLevelBtn, hasWon]);

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullScreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullScreenChange);
    };
  }, []);

  console.log("Won", hasWon);

  return (
    <main>

      <div className="menu">
        <div className="item"><a href="#" id="fullScreen" onClick={toggleFullScreen}><i className="fa-solid fa-maximize"></i></a></div>
        <div className="item" id="itemSound">
          <audio src="/images/audio.mp3" id="myAudio"></audio>
          {isSoundOn ? (
            <a href="#" id="sound" onClick={handlePlay}><i className="fa-solid fa-volume-high"></i></a>
          ) : (
            <a href="#" id="sound" onClick={handleStop}><i className="fa-solid fa-volume-xmark"></i></a>
          )}
        </div>
        <div className="item"><a href="#" id="tutorial" onClick={() => setDocs(true)}><i className="fa-solid fa-question"></i></a></div>
      </div>

      <section>
        {playerData.name === '' && (
          <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
            <h1>Bine ai venit</h1>
            <p>Completeaza formularul si joaca-te!</p>
            <Form setIsOpen={setIsOpen} setPlayerData={setPlayerData} activateFullScreen={toggleFullScreen} />
          </Modal>
        )}

        {timeLevel === 0 && (
          <Modal isOpen={true} onClose={() => setIsOpen(false)}>
            <h1>Ai pierdut!</h1>
            <p>Ai ramas fara timp. Incearca din nou!</p>
            <a href="#" onClick={handleResetGame}>Incearca din nou</a>
          </Modal>
        )}

        {hasWon && (
          <Modal isOpen={hasWon} onClose={() => setHasWon(false)}>
            <h1>Felicitari, {playerData.name}! Ai castigat</h1>
            <a href="#" onClick={handleResetGame}>Joaca din nou</a>
          </Modal>
        )}

        {levelModal && (
          <Modal isOpen={levelModal} onClose={() => setLevelModal(false)}>
            <h1>Felicitari, {playerData.name}! Ai trecut la nivelul {level + 1}</h1>
            {warnings < 3 && <p>Super! Ai reusit sa finalizezi doar cu {warnings} greseli</p>}
            {warnings >= 3 && warnings < 6 && <p> E bine! Ai reusit sa finalizezi cu {warnings} greseli</p>}
            {warnings >= 6 && <p> Ok! Ai reusit sa finalizezi cu {warnings} greseli. Data viitoare sper sa te descurci mai bine</p>}
            <a href="#" onClick={handleNewLevel}>Incepe urmatorul nivelul</a>
          </Modal>
        )}

        {docs && (
          <Modal isOpen={docs} onClose={() => setDocs(false)}>
            <h1>Descriere joc</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit iusto animi ipsum officiis magnam nobis quae vel, quia amet harum ipsam odit quis? Neque adipisci maiores, ipsa rem obcaecati beatae eveniet consectetur labore dicta pariatur, exercitationem quisquam magni accusamus vero, at dolorum inventore ratione. Ratione deleniti tenetur facilis asperiores eos minus quam voluptatem fuga maxime corrupti repellat adipisci, nulla, qui ducimus! Ducimus suscipit, fugiat perferendis voluptas ipsam totam recusandae corporis nobis, consectetur hic rem distinctio numquam, repudiandae sunt deleniti quidem. Magnam at consequatur, nam ex minima cumque velit enim nesciunt mollitia adipisci voluptate nulla ratione nostrum minus sint corrupti iusto?</p>
          </Modal>
        )}

        <div className="heading">
          <p>Timp ramas: <span id="timeLeftParagraph">{timeLevel}</span></p>
          <p>Numar greseli: <span id="warningsCounter">{warnings}</span></p>
        </div>
        <div className={`container mx-auto cards${level * 2 + 2}`} id="container">
          <div className="row" id="cardsRow">
            <CardsList cardsNumber={cardsNumber} setWarnings={setWarnings} level={level} setLevel={setLevel} setNextLevelBtn={setNextLevelBtn} setHasWon={setHasWon} />
          </div>

          {nextLevelBtn && level < 5 && playerData.name != '' && <a href="#" id="nextLevel" onClick={handleDisplayBtnByLevel}>Urmatorul nivel</a>}

        </div>
      </section>

    </main >
  );
}

export default App
