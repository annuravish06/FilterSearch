import React, { useState } from 'react'
import { Data } from "./Data"

const Search = () => {
    const [store, setStore] = useState(Data);
    const [data, setData] = useState("");

    const getdata = (e) => {
        setData(e.target.value);
    }

    let filteroutData = store.filter((item) => {
        return item.name.toLowerCase().includes(data) || item.brand.toLowerCase().includes(data)
    })


    return (

        <div className="container">
            <input type="text" placeholder="Search for food items" onChange={getdata} />
            <div className='type'>
                <h3>Name</h3>
                <h3>Brand</h3>
                <h3>Images</h3>

            </div>
            {
                filteroutData.map((cur) => {
                    return (
                        <div className="itemList">
                            <p>{cur.name}</p>
                            <p>{cur.brand}</p>
                            <img src={cur.img} />
                        </div>
                    )
                })
            }
        </div>

    )
}

export default Search