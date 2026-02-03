import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserById } from '../features/users/usersSlice'
import './UserProfilePage.css'

export default function UserProfilePage() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { selectedUser, status, error } = useSelector(state => state.users)

    useEffect(() => {
        dispatch(fetchUserById(id))
    }, [dispatch, id])

    if (status === 'loading') return <p>Загрузка...</p>
    if (status === 'failed') return <p>{error}</p>
    if (!selectedUser) return <p>Пользователь не найден</p>

    return (
        <div className="profile">
            <img
                className="avatar"
                src={`https://i.pravatar.cc/150?u=${selectedUser.id}`}
                alt="avatar"
            />
            <h2>{selectedUser.name}</h2>
            <p>@{selectedUser.username}</p>
            <p>{selectedUser.email}</p>
            <p>{selectedUser.phone}</p>
        </div>
    )
}
