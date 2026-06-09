    export function formatMarketCap(marketCap: string | undefined) {
        let number = Number(marketCap)
        
        if (number > 1000000000000) {
            let resultado = number / 1000000000000;
            return (`$${resultado.toFixed(1)}T`);
        }

        if (number > 1000000000 && number < 1000000000000) {
            let resultado = number / 1000000000;
            return (`$${resultado.toFixed(1)}B`);
        }

        if (number > 1000000 && number < 1000000000) {
            let resultado = number / 1000000;
            return (`$${resultado.toFixed(1)}M`);
        }
    }

    export function formatPriceUsd(price: string | undefined) {
        let resultado = Number(price).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })

        return (`$${resultado}`);
    }

    export function formatVolume(volume: string | undefined) {
        let number = Number(volume);
        let resultado;

        if (number > 1000000000) {
            if (number < 10000000000) {
                resultado = number / 1000000000;
                return (`$${resultado.toFixed(1)}B`); 
            } else {
                let resultado = number / 1000000000;
                return (`$${resultado.toFixed(0)}B`);
            }
        } else if (number > 1000000) {
                if (number < 10000000) {
                    resultado  = number / 1000000;
                    return (`$${resultado.toFixed(1)}M`);
                } else {
                    resultado = number / 1000000;
                    return (`$${resultado.toFixed(0)}M`);
                }
        } else if (number > 100000) {
            if (number < 10000) {
                resultado = number / 100000;
                return (`$${resultado.toFixed(1)}K`);
            } else {
                resultado = number / 1000;
                return (`$${resultado.toFixed(0)}K`);
            } 
        } else if (number > 1000) {
            resultado = number / 1000;
            return (`$${resultado.toFixed(1)}K`);
        }
    }

    export function formatChange(change: string | undefined) {
        let number = Number(change);
        return (`${number.toFixed(3)}`);
    }

    