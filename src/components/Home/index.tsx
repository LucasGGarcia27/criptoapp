import { BsSearch } from 'react-icons/bs' 
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api'
import './home.css';
import { 
    formatMarketCap, 
    formatPriceUsd, 
    formatVolume, 
    formatChange 
} 
from '../../utils/format';

interface CoinProps {
    id: string,
    name: string,
    symbol: string,
    marketCapUsd: string,
    priceUsd: string,
    volumeUsd24Hr: string,
    changePercent24Hr: string
}

function Home() {

    const [moedas, setMoedas] = useState<CoinProps[]>([]);
    const [visibleCoins, setVisibleCoins] = useState<number>(10);
    const [loading, setLoading] = useState<boolean>(true);
    const [input, setInput] = useState<string>("");

    const navigate = useNavigate();
    const apiKey = import.meta.env.VITE_API_KEY;
    useEffect(() => {
        async function loadCoins() {
            const response = await api.get('' ,{
                params: {
                    apiKey
                }
            })
            console.log(response.data.data);
            setMoedas(response.data.data);
            setLoading(false);
        }

        loadCoins();

    }, [])

    if(loading) {
        return (
            <div className="loading">
                <h3>Carregando detalhes...</h3>
            </div>
        )
    }

    function loadMoreCoins() {
        setVisibleCoins(visibleCoins + 10);
    }

    function handleSearch(e: React.FormEvent<HTMLFormElement>) { 
        e.preventDefault();
        if (input.trim() === '') return;

        const coin = moedas.find((item) => { 
            return(
                item.name.toLowerCase() === input.trim().toLowerCase() ||
                item.symbol.toLowerCase() === input.trim().toLowerCase()
            )
        });

        if (coin) { 
            navigate(`/${coin.id.toLowerCase()}`)
        } else {
            setInput("");
            navigate("/");
        }
    }

    return(
        <div className="home-div"> 
            <form className="barraButton" onSubmit={handleSearch}>
                <input 
                className="barra-pesquisa" 
                type="text" 
                placeholder="Digite o nome da moeda... EX.: Bitcoin"
                value={input}
                onChange={ (e) => setInput(e.target.value) }
                />
                <button
                    type="submit"
                    className="square">
                    <BsSearch size={32} color="#FFF"/> { /* 'BsSearch é um ícone de lupa */ }
                </button>
            </form>

            <div className="table-header">
                <span className= "firstSpan">Moeda</span>
                <span>Valor mercado</span>
                <span>Preço</span>
                <span>Volume</span>
                <span>Mudança 24h</span>
            </div>

            <div className="market-list">
                {moedas.slice(0, visibleCoins).map((item) => (
                    <div className="coin-row" key={item.id}>
                        
                        <Link to={`/${item.id}`}  className="coinName">
                            <img 
                            alt="Logo da moeda" 
                            src={`https://assets.coincap.io/assets/icons/${item.symbol.toLowerCase()}@2x.png`}
                            onError={ (e) => {
                                e.currentTarget.src="./default.png"                            
                            }}
                            />
                            <span className="label">MOEDA</span>
                            {item.name} | {item.symbol}
                            </Link>
                        <div className="centralized">
                            <span className="label">VALOR MERCADO</span>
                            <span>{(formatMarketCap(item.marketCapUsd))}</span>
                            </div>
                        <div className="centralized">
                            <span className="label">PREÇO</span>
                            <span>{(formatPriceUsd(item.priceUsd))}</span>
                            </div>
                        <div className="centralized">
                            <span className="label">VOLUME</span>
                            <span>{formatVolume(item.volumeUsd24Hr)}</span>
                            </div>
                        <div className="centralized-last">
                            { Number((item.changePercent24Hr)) > 0
                            ? <div className="positive">
                                <span className="label">MUDANÇA 24H</span>
                                <span>{`+${formatChange(item.changePercent24Hr)}`}</span>
                                </div>
                            : <div className="negative">
                                <span className="label">MUDANÇA 24H</span>
                                <span>{formatChange(item.changePercent24Hr)}</span>
                            </div>
                            }
                            </div>
                    </div>
                ))}
            </div>

            { visibleCoins != 100 ? <button className="loadMore" onClick={loadMoreCoins}>Carregar mais</button> : <div></div>}

        </div>
    )
}

export default Home;