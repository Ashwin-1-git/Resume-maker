import { Box, Paper } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiDeleteBin6Line } from "react-icons/ri";
import { getHistoryAPI, removeHistoryAPI } from '../services/allAPI';


function Histroy() {


  const [allHistory, setAllHistory] = useState([])
  console.log(allHistory);

  useEffect(() => {
    getHistory()
  }, [])

  const getHistory = async () => {
    try {
      const result = await getHistoryAPI()
      console.log(result);

      if (result.status == 200) {
        setAllHistory(result.data)
      }
    } catch (err) {
      console.log(err);

    }
  }

const deleteHistory = async(id)=>{
  try {
    await removeHistoryAPI(id)
    getHistory()
  } catch (err) {
    console.log(err);
    
  }
}

  return (
    <div>
      <h1 className='text-center my-5' >Downloaded Resume History</h1>
      <Link to={'/resume'} className='float-end me-5' style={{ marginTop: '-80px' }} >Back</Link>
      <Box component="section" className='container-fluid' >
        <div className='row' >
          {
            allHistory.length > 0 ?
              allHistory?.map(item => (
                <div key={item?.id} className='col-md-4' >
                  <Paper elevation={3} sx={{ my: 5, p: 5, textAlign: 'center' }}>
                    <div className='d-flex justify-content-between align-items-center' >
                      <h6>Review at: {item?.timeStamp}</h6>
                      <button onClick={()=>deleteHistory(item?.id)} className='btn btn-danger mb-2 fs-4' ><RiDeleteBin6Line /></button>
                    </div>
                    <div className='border rounded p-3' >
                      <img width={'200px'} height={'200px'} src="https://s3.resume.io/uploads/examples/resume/resume_pages/190/persistent-resource/high-school-student-resume-examples.jpg" alt="" />
                    </div>
                  </Paper>
                </div>
              ))
              :
              <p>No resumes are downloaded yet!!!</p>
          }
        </div>
      </Box>
    </div>
  )
}

export default Histroy