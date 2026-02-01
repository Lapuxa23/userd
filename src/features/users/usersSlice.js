import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchUsersApi } from './usersApi'

export const fetchUsers = createAsyncThunk(
    'users/fetchUsers',
    async () => {
        return await fetchUsersApi()
    }
)

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        list: [],
        status: 'idle', // idle | loading | succeeded | failed
        error: null,
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchUsers.pending, state => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.list = action.payload
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message
            })
    },
})

export default usersSlice.reducer
