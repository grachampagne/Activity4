import { useState, useEffect } from "react";

function ProductDetails({ onCalculate, onReset, inputName, setInputName, inputQuantity, setInputQuantity, inputUnit, setInputUnit }) {
    return (
        <div className="product-details">
            <h2>Product Details</h2>
            <label htmlFor="pName">Product Name:</label> <br />
            <input
                type="text"
                id="pName"
                placeholder="Name"
                value={inputName}
                required
                onChange={(e) => setInputName(e.target.value)}
            /> <br />

            <label htmlFor="pQuant">Product Quantity:</label> <br />
            <input
                type="number"
                id="pQuant"
                placeholder="Quantity"
                value={inputQuantity}
                required
                min="0"
                onChange={(e) => setInputQuantity(e.target.value)}
            /> <br />

            <label htmlFor="pUnit">Unit Price:</label> <br />
            <input
                type="number"
                id="pUnit"
                placeholder="Unit Price"
                value={inputUnit}
                onChange={(e) => setInputUnit(e.target.value)}
                required
                min="0"
            />

            <div className="button-group">
                <button
                    className="calculate-btn"
                    onClick={onCalculate}
                >CALCULATE</button>
                <button
                    className="reset-btn"
                    onClick={onReset}
                >RESET</button>
            </div>
        </div>
    );
}

function BillingDetails({ productData }) {
    if (!productData) return null;

    return (
        <div className="billing-details">
            <h2>Billing Details</h2>
            <p><strong>Product Name:</strong> {productData.name}</p>
            <p><strong>Product Quantity:</strong> {productData.quantity}</p>
            <p><strong>Unit Price:</strong> ${parseFloat(productData.unitPrice).toFixed(2)}</p>
            <p><strong>Total Price:</strong> ${(productData.quantity * productData.unitPrice).toFixed(2)}</p>
        </div>
    );
}

export default function PriceChecker() {
    const [inputName, setInputName] = useState('');
    const [inputQuantity, setInputQuantity] = useState('');
    const [inputUnit, setInputUnit] = useState('');
    const [showBilling, setShowBilling] = useState(false);
    const [productData, setProductData] = useState(null);

    useEffect(() => {
        document.title = 'Price Checker';
    }, []);

    const handleCalculate = () => {
        if (!inputName.trim() || !inputQuantity || !inputUnit) {
            alert('Please fill in all fields');
            return;
        }

        const quantity = parseFloat(inputQuantity);
        const unitPrice = parseFloat(inputUnit);

        setProductData({
            name: inputName,
            quantity: quantity,
            unitPrice: unitPrice
        });
        setShowBilling(true);
    };

    const handleReset = () => {
        setInputName('');
        setInputQuantity('');
        setInputUnit('');
        setShowBilling(false);
        setProductData(null);
    };

    return (
        <div className="price-checker">
            <h1>Price Checker</h1>
            <ProductDetails
                onCalculate={handleCalculate}
                onReset={handleReset}
                inputName={inputName}
                setInputName={setInputName}
                inputQuantity={inputQuantity}
                setInputQuantity={setInputQuantity}
                inputUnit={inputUnit}
                setInputUnit={setInputUnit}
            />

            {showBilling && <BillingDetails productData={productData} />}
        </div>
    );
}