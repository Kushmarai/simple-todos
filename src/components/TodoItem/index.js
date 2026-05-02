// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoItem, deleteUser} = props
  const {id, title} = todoItem

  const onDeleteTodo = () => {
    deleteUser(id)
  }

  return (
    <li className="list-item">
      <p className="title">{title}</p>
      <button className="delete-button" type="button" onClick={onDeleteTodo}>
        Delete
      </button>
    </li>
  )
}
export default TodoItem
