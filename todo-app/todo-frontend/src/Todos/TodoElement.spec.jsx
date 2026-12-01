import { render, screen} from "@testing-library/react"

import { describe, expect, it } from "vitest"
import { TodoElement } from "./TodoElement"
import '@testing-library/jest-dom'


describe('TodoElement', ()=> {
  it('must show text of element', async ()=> {
    const todoStub = {text: 'hello world', done: false}
    const clickFn = ()=> ()=> {}
    render(<TodoElement todo={todoStub} onClickComplete={clickFn} onClickDelete={clickFn}/>)
    expect(screen.getByText(todoStub.text)).toBeInTheDocument()
  })
  it('must show text with id: todo-element-text', async ()=> {
    const todoStub = {text: 'hello world', done: false}
    const clickFn = ()=> ()=> {}
    render(<TodoElement todo={todoStub} onClickComplete={clickFn} onClickDelete={clickFn}/>)
    expect(screen.getByTestId('todo-element-text')).toHaveTextContent(todoStub.text)
  })
})

