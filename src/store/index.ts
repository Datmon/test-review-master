import { configureStore } from '@reduxjs/toolkit'

export default configureStore({
    //comment: reducer uses implicit `any` types; consider defining typed RootState and Action types
    reducer: {
        //comment: ensure reducers are pure and return new state objects (immutability is required)
        list: (state = {todos: []}, action) => {
            switch (action.type) {
                case 'ADD_TODO': {
                    return { ...state, todos: [...state.todos, action.payload] }
                }
                case 'REMOVE_TODO': {
                    return {
                        ...state,
                        todos: state.todos.filter((t: any, index: number) => index !== action.payload),
                    };
                }
                case 'CHANGE_TODOS': {
                    return {
                        todos: action.payload,
                    };
                }
                default:
                    return state;
            }
        }
    }
})
