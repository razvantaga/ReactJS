export default function Card({ item, handleSelectedCards, stopFlip }) {
    return (
        <div
            className={`card ${item.flipped ? "active" : ""}`}
            onClick={() => !stopFlip && handleSelectedCards(item)}
        >
            <img src="../images/bg-cart.png" alt="back" />
            <img src={item.img} alt="front" />
        </div>
    );
}