import style from './Header.module.css';

export default function Header({ totalProdutos }) {
    return (
        <div className={style.header}>
            <div className={style.headerContainer}>
                <h1>🛒 Loja de Eletrônicos</h1>
                <h2>Os melhores produtos com os melhores preços!</h2>
                <p>Total de produtos: {totalProdutos}</p>
            </div>
        </div>
    )
}

