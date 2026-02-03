import React from 'react';
import styles from './InputNewTodo.module.css'

type InputNewTodoProps = {
    todoTitle: string,
    onChange: (todoTitle: string) => void,
    onSubmit: (todo: any) => void,

}
type InputNewTodoState = {
    value: string
}

//comment: chaned class component to functional component 
export class InputNewTodo extends React.Component<InputNewTodoProps, InputNewTodoState> {
    //comment: `state.value` is used but not initialized — add a constructor to set initial state
    constructor(props: InputNewTodoProps) {
        super(props);
        this.state = { value: '' };
    }

    componentDidUpdate(prevProps: Readonly<InputNewTodoProps>, prevState: Readonly<InputNewTodoState>, snapshot?: any) {
        if (this.props.todoTitle !== prevProps.todoTitle) {
            this.setState({value: this.props.todoTitle})
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.props.onChange(e.target.value);
    }

    //comment: use `event.key === 'Enter'` (keyCode is deprecated)
    //comment: prefer `const` over `var`; avoid reading `.trim()` from possibly undefined props/state
    handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key !== 'Enter') {
            return;
        }

        event.preventDefault();

        const val = (this.props.todoTitle || '').trim();

        if (val) {
            this.props.onSubmit({
                title: this.state.value,
                isDone: false,
            });
            this.props.onChange('');
        }
    }

    render() {
        return (
            <input
                className={styles['new-todo']}
                type="text"
                value={this.props.todoTitle}
                onChange={this.handleChange}
                onKeyDown={this.handleKeyDown}
                placeholder="What needs to be done?"
            />
        );
    }
}
