import React from 'react'
import Notes from './Notes'
import NoteState from '../context/noteState'


const Home = (props) => {
  const {showAlert, isAuthenticated, authChecked} = props;
   return (
    <div>
      
      <NoteState>
        <Notes
          showAlert={showAlert}
          isAuthenticated={isAuthenticated}
          authChecked={authChecked}
        />
      </NoteState>

    </div>
  )
}

export default Home
