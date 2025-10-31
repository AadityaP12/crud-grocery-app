import {useState} from "react";

function App(){


  const [groceries, setGroceries]=useState([
    { id: 1, name: "Apples", quantity: 10, price: 2.5 },
    { id: 2, name: "Bananas", quantity: 6, price: 1.2 },
    { id: 3, name: "Bread", quantity: 4, price: 3.0 }
    
  ]);

  const [search, setSearch]=useState("");


  const [formData, setFormData]=useState({
    name:"",
    quantity:"",
    price:""
  });

  const handleChange=(e)=> {
    setFormData({...formData, [e.target.name]:e.target.value});
  }

  

  const handleSubmit=(e)=>{

    e.preventDefault();
    const validIds=groceries.map((g)=>Number(g.id)).filter((id)=> !isNaN(id) );

    const nextId=validIds.length===0? 1: Math.max(...validIds)+1;

    const newGrocery={...formData, id: nextId};
    
    setGroceries([...groceries, newGrocery]);
    

    setFormData({
      name:"",
      quantity:"",
      price:""
    });
  }

  const filteredGroceries=groceries.filter((g)=> g.name.toLowerCase().includes(search.toLowerCase()));

  const handleDelete=(id)=>{

    setGroceries(groceries.filter((g)=> g.id!=id));
  }



  return(
    <>
    <div>
      <input
      type="text"
      name="search"
      placeholder="search for groceries"
      value={search}
      onChange={(e)=>{setSearch(e.target.value)}}
      />
      <form onSubmit={handleSubmit}>
        <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        />
        <br/>
        <input
        type="text"
        name="quantity"
        placeholder="Enter Quantity"
        value={formData.quantity}
        onChange={handleChange}
        />
        <br/>
        <input
        type="text"
        name="price"
        placeholder="Enter Price"
        value={formData.price}
        onChange={handleChange}
        />
        <br/>
        <button type="submit">Add grocery</button>
      </form>

      
      <table border={1}>
        <thead>
          {
            filteredGroceries.length===0?(
              <tr></tr>
            ): (

              <tr>
                <th>id</th>
                <th>name</th>
                <th>quantity</th>
                <th>price</th>
                <th>Actions</th>
              </tr>
            )
          }
        </thead>
        <tbody>
          {
            filteredGroceries.length===0?(
              <tr>
                <td colSpan={4}>No groceries found</td>  
              </tr>          
            ): (
              filteredGroceries.map((grocery)=>(
                <tr key={grocery.id}>
                  <td>{grocery.id}</td>
                  <td>{grocery.name}</td> 
                  <td>{grocery.quantity}</td>
                  <td>{grocery.price}</td>
                  <td>
                    <button onClick={()=>handleDelete(grocery.id)}>Delete</button>
                  </td>         
                </tr>
              ))        
            )
          }
        </tbody>
      </table>
    </div>
    
    </>
  )

}

export default App;