import React from 'react'
import { MoonLoader, PuffLoader, ScaleLoader, SquareLoader, SyncLoader } from 'react-spinners'

export default function Loader() {
  return (
   <>
   <div className="container">
    <div className="row">
        <div className="col-3 mx-auto" style={{height:"60vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <PuffLoader color='#063547' size={50} loading={true} />
        </div>
    </div>
   </div>
   </>
  )
}
