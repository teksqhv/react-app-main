import { useEffect, useMemo, useState } from "react";

function CurrencyPage() {
    const [currencies, setCurrencies] = useState([]);
    const [date, setDate] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [amount, setAmount] = useState("100");
    const [fromCode, setFromCode] = useState("USD");
    const [toCode, setToCode] = useState("RUB");

    useEffect(() => {
        async function getCurrencies() {
            try {
                const response = await fetch("https://www.cbr-xml-daily.ru/daily_json.js");
                if (!response.ok) {
                    throw new Error("Ошибка получения курса валют");
                }
                const data = await response.json();

                const codes = ["USD", "EUR", "GBP", "CNY"];
                const result = codes.map((code) => {
                    const currency = data.Valute[code];
                    return {
                        code: currency.CharCode,
                        name: currency.Name,
                        value: currency.Value / currency.Nominal,
                        previous: currency.Previous / currency.Nominal,
                    };
                });

                // Добавляем рубль как базовую валюту
                result.push({
                    code: "RUB",
                    name: "Российский рубль",
                    value: 1,
                    previous: 1,
                });

                setCurrencies(result);
                setDate(data.Date);
            } catch (err) {
                setError("Не удалось загрузить курсы валют");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        getCurrencies();
    }, []);

    const rates = useMemo(() => {
        const map = {};
        currencies.forEach((currency) => {
            map[currency.code] = currency.value;
        });
        return map;
    }, [currencies]);

    const converted = useMemo(() => {
        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount) || numericAmount < 0) return 0;
        const fromRate = rates[fromCode];
        const toRate = rates[toCode];
        if (!fromRate || !toRate) return 0;
        return (numericAmount * fromRate) / toRate;
    }, [amount, fromCode, toCode, rates]);

    return (
        <section className="currency">
            <h2>Курсы валют ЦБ РФ</h2>

            {loading && <p>Загрузка курсов валют...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && (
                <>
                    <p>
                        Дата обновления:{" "}
                        {new Date(date).toLocaleDateString("ru-RU")}
                    </p>

                    {/* КОНВЕРТЕР */}
                    <div className="currency-converter">
                        <h3>Конвертер валют</h3>

                        <div className="converter-row">
                            <label>
                                Сумма
                                <input
                                    type="number"
                                    min="0"
                                    step="any"
                                    value={amount}
                                    onChange={(event) => setAmount(event.target.value)}
                                />
                            </label>

                            <label>
                                Из
                                <select
                                    value={fromCode}
                                    onChange={(event) => setFromCode(event.target.value)}
                                >
                                    {currencies.map((currency) => (
                                        <option key={currency.code} value={currency.code}>
                                            {currency.code} — {currency.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                В
                                <select
                                    value={toCode}
                                    onChange={(event) => setToCode(event.target.value)}
                                >
                                    {currencies.map((currency) => (
                                        <option key={currency.code} value={currency.code}>
                                            {currency.code} — {currency.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        <div className="converter-result">
                            <strong>
                                {converted.toFixed(2)} {toCode}
                            </strong>
                        </div>
                    </div>

                    {/* СПИСОК КУРСОВ */}
                    <div className="currency-list">
                        {currencies
                            .filter((currency) => currency.code !== "RUB")
                            .map((currency) => {
                                const difference = currency.value - currency.previous;
                                return (
                                    <div key={currency.code} className="currency-item">
                                        <div>
                                            <h3>{currency.code}</h3>
                                            <p>{currency.name}</p>
                                        </div>
                                        <div>
                                            <strong>{currency.value.toFixed(2)} Руб</strong>
                                            <p>
                                                {difference > 0 ? "+" : difference < 0 ? "-" : "—"}{" "}
                                                {Math.abs(difference).toFixed(4)} Руб
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </>
            )}
        </section>
    );
}

export default CurrencyPage;