import React, { useEffect, useState } from "react";

import React from 'react'

const ProductList = () => {
    const (Productname, setProductName)= useState();
    const (productqtl, setProductQtl)= useState();
    const (email,setEmail)= useState();
    const (phoneNumber,setPhonenumber) = useState();

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">Product List</div>
        <div className="card-body">
            <form>
                <ul>
                    <li value={setProductName} ></li>
                    <li value={setProductQtl}>Product Qtl</li>
                    <li value={setEmail}>Email</li>
                    <li value={setPhonenumber}>PhoneNumber</li>
                    <button>submit</button>
                </ul>
            </form>
        </div>
      </div>
    </div>
  )
}

