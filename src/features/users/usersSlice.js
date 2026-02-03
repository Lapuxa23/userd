import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchUsersApi, fetchUserByIdApi } from './usersApi'

export const fetchUsers = createAsyncThunk(
    'users/fetchUsers',
    async () => {
        return await fetchUsersApi()
    }
)

export const fetchUserById = createAsyncThunk(
    'users/fetchUserById',
    async (id) => {
        return await fetchUserByIdApi(id)
    }
)

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        list: [],
        selectedUser: null,
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchUsers.pending, state => {
                state.status = 'loading'
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.list = action.payload
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message
            })

            .addCase(fetchUserById.pending, state => {
                state.status = 'loading'
                state.selectedUser = null
            })
            .addCase(fetchUserById.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.selectedUser = action.payload
            })
            .addCase(fetchUserById.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message
            })
    },
})

export default usersSlice.reducer
