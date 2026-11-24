import { useEffect, useState } from "react";
import Data from "../utils/data";
import Card from "./Card";

export default function CardsList({ cardsNumber, setWarnings, level, setLevel, setNextLevelBtn, setHasWon }) {
    const [firstCard, setFirstCard] = useState(null);
    const [secondCard, setSecondCard] = useState(null);
    const [stopFlip, setStopFlip] = useState(false);
    const [cards, setCards] = useState([]);

    useEffect(() => {
        const selected = Data.slice(0, cardsNumber);

        const shuffled = [...selected, ...selected]
            .map(card => ({
                ...card,
                uuid: crypto.randomUUID(),
                flipped: false,
                matched: false,
            }))
            .sort(() => Math.random() - 0.5);

        setCards(shuffled);

    }, [cardsNumber]);

    useEffect(() => {
        if (!firstCard || !secondCard) return;

        setStopFlip(true);

        if (firstCard.img === secondCard.img) {
            setCards(prev =>
                prev.map(card =>
                    card.img === firstCard.img
                        ? { ...card, matched: true, flipped: true }
                        : card
                )
            );

            resetSelection();
        } else {
            setTimeout(() => {
                setCards(prev =>
                    prev.map(card =>
                        card.uuid === firstCard.uuid ||
                            card.uuid === secondCard.uuid
                            ? { ...card, flipped: false }
                            : card
                    )
                );

                setWarnings(prevWarnings => prevWarnings + 1);
                resetSelection();
            }, 1000);
        }

    }, [firstCard, secondCard]);

    useEffect(() => {
        if (cards.length === 0) return;

        const allMatched = cards.every(card => card.matched);

        if (allMatched && level === 5) {
            setHasWon(true);
            console.log("You won the game!");
        } else if (allMatched && level < 5) {
            setNextLevelBtn(true);
            console.log("Next level");
        }

    }, [cards]);

    const resetSelection = () => {
        setFirstCard(null);
        setSecondCard(null);
        setStopFlip(false);
    };

    const handleSelectedCards = (card) => {
        if (stopFlip || card.flipped || card.matched) return;

        const updatedCards = cards.map(c =>
            c.uuid === card.uuid ? { ...c, flipped: true } : c
        );

        setCards(updatedCards);

        if (!firstCard) {
            setFirstCard(card);
            return;
        }

        setSecondCard(card);
    };


    return (
        <>
            {cards.map(card => (
                <Card
                    key={card.uuid}
                    item={card}
                    handleSelectedCards={handleSelectedCards}
                    stopFlip={stopFlip}
                />
            ))}
        </>
    );
}