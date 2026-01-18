
import {createSlice} from '@reduxjs/toolkit';

const SocialSlice=createSlice({
    name:"Social",
    initialState:{
books:["Social book 1" , "Social Book 2"]
    },

    reducers:{
        addBook:(state,action)=>{
            console.log("action" , action)
            console.log("action.payload", action.payload)
            state.books.push(action.payload)

        }
    }
})

export const {addBook}=SocialSlice.actions // destructing
export default SocialSlice.reducer;
