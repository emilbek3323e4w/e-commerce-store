import React from 'react';
import SearchIcon from '../assets/zoom-svgrepo-com.svg'
import ProductGrid from './ProductGrid';

function Search({search, handleSearch}){
    return(
        <div className='search-box'>
                <img src={SearchIcon} alt="Seacrh Icon"  className='search-image'/>
                <input 
                type="text" 
                value={search}
                placeholder="Поиск..." 
                className="search-input"
                onChange={(event) => handleSearch(event.target.value)}
                ></input>
        </div>
    );
}

export default Search