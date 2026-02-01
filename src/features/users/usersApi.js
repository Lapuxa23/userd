export const fetchUsersApi = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!res.ok) throw new Error('Ошибка загрузки пользователей')
    return res.json()
}
