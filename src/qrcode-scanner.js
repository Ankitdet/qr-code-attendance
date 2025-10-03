import React, { useState } from "react";
import { QrReader } from "react-qr-reader";

const QrScanner = () => {
    const [result, setResult] = useState("No result");

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h1>QR Code Scanner</h1>
            <QrReader
                constraints={{ facingMode: "environment" }} // Use back camera on mobile
                onResult={(result, error) => {
                    if (!!result) {
                        setResult(result?.text);
                    }

                    if (!!error) {
                        console.info(error);
                    }
                }}
                style={{ width: "100%" }}
            />
            <p>Scanned Result: {result}</p>
        </div>
    );
};

export default QrScanner;
