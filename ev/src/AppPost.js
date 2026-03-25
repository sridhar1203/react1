import React from 'react'

function AddPost({topic ,handlesubmit,setTopic}) {
  return (
    <div>
        <h1> Addpost</h1>
        <form> 
            <label> Title</label>
<input type='text' value={topic} onChange={(e) => setTopic(e.target.value)} />
<button type='submit' onClick={handlesubmit}> Add Data</button>

        </form>
    </div>
  )}

export default AddPost