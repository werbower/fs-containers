import { afterEach } from "vitest"
import { cleanup } from "@testing-library/react"
import '@testing-library/jest-dom'


// hooks reset before each test file
afterEach(() => {
  cleanup()
})