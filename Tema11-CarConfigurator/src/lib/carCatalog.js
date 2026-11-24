import baseCars from "./cars.json"

export const brands = [
    { id: "Audi", name: "Audi", image: "/images/audi.webp" },
    { id: "BMW", name: "BMW", image: "/images/bmw.png" },
    { id: "Mercedes", name: "Mercedes-Benz", image: "/images/mercedes.png" },
]

const baseBrandByCarId = {
    1: "Audi",
    2: "BMW",
    3: "Mercedes",
}

const additionalModels = [
    { id: 4, templateId: 1, brand: "Audi", name: "Audi Q6 e-tron", price: 74900, image: "/images/audi-q6.png", type: "SUV" },
    { id: 5, templateId: 1, brand: "Audi", name: "Audi RS 7 Sportback", price: 118000, image: "/images/audi-rs7.webp", type: "Sportback" },
    { id: 6, templateId: 2, brand: "BMW", name: "BMW X5", price: 78100, image: "/images/bmw-x5.webp", type: "SUV" },
    { id: 7, templateId: 2, brand: "BMW", name: "BMW M5", price: 142000, image: "/images/bmw-m5.png", type: "Sedan" },
    { id: 8, templateId: 3, brand: "Mercedes", name: "Mercedes GLA", price: 48000, image: "/images/gla.jpg", type: "SUV" },
    { id: 9, templateId: 3, brand: "Mercedes", name: "Mercedes S-Class", price: 112000, image: "/images/s-class.jpg", type: "Sedan" },
]

export const cars = [
    ...baseCars.map((car) => ({
        ...car,
        brand: baseBrandByCarId[car.id],
    })),
    ...additionalModels.map(({ templateId, ...model }) => ({
        ...baseCars.find((car) => car.id === templateId),
        ...model,
    })),
]
