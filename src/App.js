import {useState, useEffect} from 'react'

import './App.css'

const App = () => {
  const [data, setData] = useState(null)
  const [activeCategoryId, setActiveCategoryId] = useState('')
  const [cart, setCart] = useState({})

  useEffect(() => {
    fetch('https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details')
      .then(res => res.json())
      .then(result => {
        setData(result[0])
        setActiveCategoryId(result[0].table_menu_list[0].menu_category_id)
      })
  }, [])

  const updateQuantity = (id, delta) => {
    setCart(prev => ({...prev, [id]: Math.max((prev[id] || 0) + delta, 0)}))
  }

  if (!data) return <div>Loading...</div>

  const activeCategory = data.table_menu_list.find(
    cat => cat.menu_category_id === activeCategoryId,
  )
  const totalItems = Object.values(cart).reduce((acc, curr) => acc + curr, 0)

  return (
    <div style={{fontFamily: 'sans-serif'}}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '10px 5%',
          borderBottom: '1px solid #ccc',
        }}
      >
        <h2>{data.restaurant_name}</h2>
        <div style={{fontSize: '1.2rem'}}>
          My Orders{' '}
          <span
            style={{
              background: 'red',
              color: 'white',
              padding: '2px 8px',
              borderRadius: '50%',
            }}
          >
            {totalItems}
          </span>
        </div>
      </header>

      <nav
        style={{
          display: 'flex',
          overflowX: 'auto',
          borderBottom: '1px solid #eee',
          whiteSpace: 'nowrap',
          padding: '10px',
        }}
      >
        {data.table_menu_list.map(cat => (
          <button
            type="button"
            key={cat.menu_category_id}
            onClick={() => setActiveCategoryId(cat.menu_category_id)}
            style={{
              marginRight: '20px',
              padding: '10px',
              border: 'none',
              background: 'none',
              color:
                activeCategoryId === cat.menu_category_id ? 'red' : 'black',
              borderBottom:
                activeCategoryId === cat.menu_category_id
                  ? '2px solid red'
                  : 'none',
              cursor: 'pointer',
            }}
          >
            {cat.menu_category}
          </button>
        ))}
      </nav>

      <ul style={{listStyle: 'none', padding: '10px 5%'}}>
        {activeCategory?.category_dishes.map(dish => (
          <li
            key={dish.dish_id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '20px 0',
              borderBottom: '1px solid #eee',
            }}
          >
            <div style={{flex: 1}}>
              <div style={{display: 'flex', alignItems: 'center'}}>
                <span
                  style={{
                    border: `1px solid ${
                      dish.dish_Type === 2 ? 'green' : 'red'
                    }`,
                    padding: '2px',
                    marginRight: '10px',
                    fontSize: '10px',
                  }}
                >
                  ●
                </span>
                <h3 style={{margin: 0}}>{dish.dish_name}</h3>
              </div>
              <p style={{fontWeight: 'bold'}}>
                {dish.dish_currency} {dish.dish_price}
              </p>
              <p style={{color: '#666', fontSize: '14px'}}>
                {dish.dish_description}
              </p>
              {dish.dish_Availability ? (
                <div
                  style={{
                    background: 'green',
                    display: 'inline-flex',
                    alignItems: 'center',
                    borderRadius: '15px',
                    padding: '5px 10px',
                    color: 'white',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => updateQuantity(dish.dish_id, -1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                    }}
                  >
                    -
                  </button>
                  <span style={{margin: '0 15px'}}>
                    {cart[dish.dish_id] || 0}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(dish.dish_id, 1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                    }}
                  >
                    +
                  </button>
                </div>
              ) : (
                <p style={{color: 'red'}}>Not Available</p>
              )}
              {dish.addonCat.length > 0 && (
                <p style={{color: 'red', fontSize: '12px', marginTop: '10px'}}>
                  Customizations available
                </p>
              )}
            </div>
            <div style={{textAlign: 'right', marginLeft: '20px'}}>
              <p style={{fontSize: '12px'}}>{dish.dish_calories} calories</p>
              <img
                src={dish.dish_image}
                alt={dish.dish_name}
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '10px',
                  objectFit: 'cover',
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
