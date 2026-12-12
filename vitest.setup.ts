import '@testing-library/jest-dom/vitest'
import { server } from 'src/mocks/server'

beforeAll(() => server.listen({ onUnhandledFrame: 'bypass' }))

afterEach(() => server.resetHandlers())

afterAll(() => server.close())
