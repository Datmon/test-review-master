import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './UserSelect.module.css';

type UserSelectProps = {
    user?: number,
    idx: number,
}

function UserSelect(props: UserSelectProps) {
    const dispatch = useDispatch();
    const todos = useSelector((state: {list: { todos: any[] }}) => state.list.todos);
    //comment: console.log left in production code; remove or gate behind debug flag
    //comment: fetch lacks error handling (.catch) and should handle network errors
    //comment: consider typing the API response and adding cleanup for async effects
    React.useEffect(
        () => {
            console.log('userSelect');
            fetch('https://jsonplaceholder.typicode.com/users/').then(
                (users) => users.json(),
            ).then(users => setOptions(users)).catch(err => console.error('Failed to load users', err))
        },
        [],
    )
    //comment: state uses implicit `any[]` — add a proper type for options (e.g. Array<User>)
    const [options, setOptions] = React.useState<any[]>([]);

    const { idx } = props;
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const changedTodos = todos.map((t, index) => {
            const res = { ...t }
            //comment: use strict equality `===` to avoid unexpected coercion
            if (index === idx) {
                //comment: console.log left in production code; remove or use debug logger
                console.log('props.user', props.user);
                res.user = e.target.value;
            }
            return res;
        })
        dispatch({type: 'CHANGE_TODOS', payload: changedTodos})
    }

    return (
        <select name="user" className={styles.user} onChange={handleChange}>
            {options.map((user: any) => (
                //comment: missing `key` prop for list items; use a stable unique key like `user.id`
                <option key={user.id} value={user.id}>{user.name}</option>
            ))}
        </select>
    );
}

export default UserSelect;
