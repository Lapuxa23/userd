import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function UserProfilePage() {
    const { id } = useParams()
    const { list, status } = useSelector(state => state.users)

    if (status === 'loading') return <p>Загрузка...</p>

    const user = list.find(u => u.id === Number(id))

    if (!user) return <p>Пользователь не найден</p>

    return (
        <div>
            <h1>Профиль пользователя</h1>

            <img
                src={`https://i.pravatar.cc/150?u=${user.id}`}
                alt="avatar"
            />

            <p><b>Имя:</b> {user.name}</p>
            <p><b>Username:</b> {user.username}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Телефон:</b> {user.phone}</p>
        </div>
    )
}
