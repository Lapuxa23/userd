export const fetchUserByIdApi = async (id) => {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        if (!res.ok) {
            throw new Error('Пользователь не найден')
        }

        return await res.json()
    } catch (error) {
        throw error
    }
}
