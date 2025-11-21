// simple wrapper - can be expanded to use react-query
import { fetchUsers } from '../api'
export const getUsers = async () => fetchUsers()