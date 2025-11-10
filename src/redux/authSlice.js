import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCurrentUser } from "./authAPI";


const registerUser = createAsyncThunk('user/register', async(formData, thunkAPI)=>{
    try{
      const response = await register0(formData)
      return response.data
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data.message)
    }
})

const loginuser = createAsyncThunk('user/register', async(formData, thunkAPI)=>{
    try{
     const response = await login(formData)
     return response.data
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data.message)
    }
})

const getUserInfo = createAsyncThunk('user/userInfo', async(formData, thunkAPI)=>{
    try{
       const repsonse = await getCurrentUser()
       return repsonse.data
    }catch(error){
      return thunkAPI.rejectWithValue(error.response?.data.message)
    }
})

const tokenFromStorage = localStorage.getItem('token') || null

const initialState={
    token:tokenFromStorage,
    user:tokenFromStorage,
    status:"idle",
    error:null
}


const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers:{
        logout(state){
            state.token=null,
            state.user=null,
            localStorage.removeItem('token')
        },
        setUser(state,action){
            state.user = action.payload;
        }
    },
    extraReducers(builder){
        builder
        .addCase(registerUser.fulfilled, (state, action)=>{state.status='succeeded'})
        .addCase(registerUser.rejected, (state, action)=>{state.status='failed', state.error= action.error})

        .addCase(loginuser.fulfilled, (state, action)=>{
            state.status='succeeded'
            const token = action.payload.token
            state.token = token;
            localStorage.setItem('token', token)
        })
        .addCase(loginuser.rejected, (state, action)=>{state.status='failed', state.error= action.error})

        .addCase(getUserInfo.fulfilled,(state, action)=>{
            state.status='succeded'
            user = action.payload
        })
        .addCase(getUserInfo.rejected, (state, action)=>{state.status='failed', state.error= action.error})
    }
})

export const {logout, setUser} = authSlice.actions
export default authSlice.reducer
