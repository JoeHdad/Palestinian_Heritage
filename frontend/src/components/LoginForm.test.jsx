import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import configureStore from 'redux-mock-store'
import LoginForm from './LoginForm'
import { loginUser } from '../store/slices/authSlice'

const mockStore = configureStore([])

const mockOnSuccess = jest.fn()
const mockOnSwitchToRegister = jest.fn()

const renderWithProviders = (component, initialState = {}) => {
  const store = mockStore({
    auth: {
      isLoading: false,
      error: null,
      user: null,
      ...initialState
    }
  })

  return {
    ...render(
      <Provider store={store}>
        {component}
      </Provider>
    ),
    store
  }
}

describe('LoginForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders login form correctly', () => {
    renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />)

    expect(screen.getByText('Welcome Back')).toBeInTheDocument()
    expect(screen.getByText('Sign in to your account')).toBeInTheDocument()
    expect(screen.getByLabelText('Username or Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
    expect(screen.getByText("Don't have an account?")).toBeInTheDocument()
  })

  test('shows validation errors for empty fields', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />)

    const submitButton = screen.getByRole('button', { name: 'Sign In' })
    await user.click(submitButton)

    expect(screen.getByText('Username or email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
  })

  test('clears validation errors when user starts typing', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />)

    const submitButton = screen.getByRole('button', { name: 'Sign In' })
    await user.click(submitButton)

    expect(screen.getByText('Username or email is required')).toBeInTheDocument()

    const usernameInput = screen.getByLabelText('Username or Email')
    await user.type(usernameInput, 'testuser')

    expect(screen.queryByText('Username or email is required')).not.toBeInTheDocument()
  })

  test('toggles password visibility', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />)

    const passwordInput = screen.getByLabelText('Password')
    const toggleButton = screen.getByText('👁️')

    expect(passwordInput).toHaveAttribute('type', 'password')

    await user.click(toggleButton)
    expect(passwordInput).toHaveAttribute('type', 'text')
    expect(screen.getByText('🙈')).toBeInTheDocument()
  })

  test('displays loading state', () => {
    renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />, { isLoading: true })

    expect(screen.getByRole('button', { name: 'Signing in...' })).toBeDisabled()
    expect(screen.getByLabelText('Username or Email')).toBeDisabled()
    expect(screen.getByLabelText('Password')).toBeDisabled()
  })

  test('displays auth error', () => {
    renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />, { error: 'Invalid credentials' })

    expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
  })

  test('calls onSwitchToRegister when sign up link is clicked', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />)

    const signUpLink = screen.getByText('Sign up')
    await user.click(signUpLink)

    expect(mockOnSwitchToRegister).toHaveBeenCalledTimes(1)
  })

  test('submits form successfully', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<LoginForm onSuccess={mockOnSuccess} onSwitchToRegister={mockOnSwitchToRegister} />)

    const usernameInput = screen.getByLabelText('Username or Email')
    const passwordInput = screen.getByLabelText('Password')
    const submitButton = screen.getByRole('button', { name: 'Sign In' })

    await user.type(usernameInput, 'testuser')
    await user.type(passwordInput, 'testpass')
    await user.click(submitButton)

    const actions = store.getActions()
    expect(actions).toContainEqual(loginUser({ username_or_email: 'testuser', password: 'testpass' }))
  })
})