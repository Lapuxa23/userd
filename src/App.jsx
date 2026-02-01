import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UsersPage from './pages/UsersPage'
import UserProfilePage from './pages/UserProfilePage'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<UsersPage />} />
                <Route path="/users/:id" element={<UserProfilePage />} />
            </Routes>
        </BrowserRouter>
    )
}
