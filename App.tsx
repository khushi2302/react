import React from 'react'
import { Layout } from './components/Layout'
import { UserTable } from './components/UserTable'


const App: React.FC = () => {
return (
<Layout>
<UserTable />
</Layout>
)
}


export default App