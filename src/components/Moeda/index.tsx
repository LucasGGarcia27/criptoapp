import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react';
import api from '../../services/api';
import './moeda.css'
import { 
    formatMarketCap, 
    formatPriceUsd, 
    formatVolume, 
    formatChange 
} 
from '../../utils/format';

interface infoCoin {
    name: string,
    symbol: string,
    marketCapUsd: string,
    priceUsd: string,
    volumeUsd24Hr: string,
    changePercent24Hr: string
}

function Moeda() {
    const { id } = useParams();

    const [coin, setCoin] = useState<infoCoin | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const apiKey = import.meta.env.VITE_API_KEY;


    useEffect(() => {
        async function loadCoin() {
            await api.get(`/${id}`, {
                params: {
                    apiKey: apiKey,
                }
            }
            )

            .then((response)=>{
                console.log(response.data.data);
                setCoin(response.data.data);
                setLoading(false);
            })
            .catch(()=>{
                console.log("API não encontrada.")
                return;
            })

        }

        loadCoin();

    }, [id, apiKey])

    useEffect(()=> {
        console.log(coin);
    },[coin])

    if(loading) {
        return (
            <div className="loading">
                <h3>Carregando detalhes...</h3>
            </div>
        )
    }

    return (
        <div className="box">
            <h2 className="name">{coin?.name}</h2>
            <h2 className="symbol">{coin?.symbol}</h2>

            <div className="box-info">
                <img
                    src={`https://assets.coincap.io/assets/icons/${coin?.symbol.toLowerCase()}@2x.png`}
                    onError={ (e) => {
                        e.currentTarget.src="./default.png" 
                    }}  
                />

                <h3>{coin?.name} | {coin?.symbol}</h3> 
                <span>
                    <strong>Preço: </strong>
                    {formatPriceUsd(coin?.priceUsd)}
                    </span>
                <span>
                    <strong>Mercado: </strong>
                    {formatMarketCap(coin?.marketCapUsd)}
                    </span>
                <span>
                    <strong>Volume: </strong>
                    {formatVolume(coin?.volumeUsd24Hr)}
                    </span>
                <span className="last-span">
                    <strong>Mudança 24h: </strong>
                    {
                    Number(formatChange(coin?.changePercent24Hr)) > 0 
                    ? <div className="positivo">{`+${formatChange(coin?.changePercent24Hr)}`}</div> 
                    : <div className="negativo">{`${formatChange(coin?.changePercent24Hr)}`}</div>
                    }
                </span>
            </div>
        </div>
    )
}

export default Moeda;