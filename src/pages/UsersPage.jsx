import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../features/users/usersSlice'
import { useNavigate } from 'react-router-dom'

export default function UsersPage() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { list, status, error } = useSelector(state => state.users)

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchUsers())
        }
    }, [dispatch, status])

    if (status === 'loading') return <p>Загрузка...</p>
    if (status === 'failed') return <p>Ошибка: {error}</p>

    return (
        <div>
            <h1>Пользователи</h1>

            {list.map(user => (
                <div
                    key={user.id}
                    onClick={() => navigate(`/users/${user.id}`)}
                    style={{
                        border: '1px solid #ccc',
                        padding: 10,
                        marginBottom: 10,
                        cursor: 'pointer',
                    }}
                >
                    <img
                        src={`https://i.pravatar.cc/150?u=${user.id}`}
                        alt="avatar"
                        width={50}
                    />
                    <h3>{user.name}</h3>
                    <p>@{user.username}</p>
                </div>
            ))}
        </div>
    )
}
