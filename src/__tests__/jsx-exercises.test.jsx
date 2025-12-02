import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

/**
 * 🧪 JSX Practice Tests
 * 
 * Welcome! Your goal is to fix each failing test by modifying the component
 * inside the test. Don't modify the expect() statements!
 * 
 * Tips:
 * - Use `it.only("test name", ...)` to run only one test at a time
 * - Read the error messages carefully - they tell you what's expected
 * - Check the JSX rules if you get stuck
 * 
 * Good luck! 🚀
 */

describe('JSX Exercises - Displaying Variables', () => {
  
  it('Exercise 1: Display a string variable', () => {
    const greeting = 'Hello, World!'
    
    // 🔧 FIX: Display the greeting variable inside the <h1> tag
    function Greeting() {
      return <h1>FIX_ME</h1>
    }
    
    render(<Greeting />)
    expect(screen.getByRole('heading')).toHaveTextContent('Hello, World!')
  })

  it('Exercise 2: Display a number variable', () => {
    const count = 42
    
    // 🔧 FIX: Display the count variable inside the <span>
    function Counter() {
      return <span>FIX_ME</span>
    }
    
    render(<Counter />)
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('Exercise 3: Display an object property', () => {
    const user = { name: 'Alice', age: 25 }
    
    // 🔧 FIX: Display the user's name inside the <p> tag
    function UserName() {
      return <p>FIX_ME</p>
    }
    
    render(<UserName />)
    expect(screen.getByText('Alice')).toBeInTheDocument()
  })

  it('Exercise 4: Display multiple variables', () => {
    const firstName = 'John'
    const lastName = 'Doe'
    
    // 🔧 FIX: Display "John Doe" (first name, space, last name)
    function FullName() {
      return <span>FIX_ME</span>
    }
    
    render(<FullName />)
    expect(screen.getByText('John Doe')).toBeInTheDocument()
  })

})

describe('JSX Exercises - JavaScript Expressions', () => {

  it('Exercise 5: Calculate inside JSX', () => {
    const a = 10
    const b = 5
    
    // 🔧 FIX: Display the sum of a + b
    function Sum() {
      return <span>FIX_ME</span>
    }
    
    render(<Sum />)
    expect(screen.getByText('15')).toBeInTheDocument()
  })

  it('Exercise 6: Call a function inside JSX', () => {
    const name = 'react'
    
    function capitalize(str) {
      return str.charAt(0).toUpperCase() + str.slice(1)
    }
    
    // 🔧 FIX: Display the capitalized name using the function
    function CapitalizedName() {
      return <span>FIX_ME</span>
    }
    
    render(<CapitalizedName />)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('Exercise 7: Use a ternary expression', () => {
    const isLoggedIn = true
    
    // 🔧 FIX: Display "Welcome back!" if isLoggedIn is true, otherwise "Please log in"
    function WelcomeMessage() {
      return <p>FIX_ME</p>
    }
    
    render(<WelcomeMessage />)
    expect(screen.getByText('Welcome back!')).toBeInTheDocument()
  })

  it('Exercise 8: Use template literals', () => {
    const item = 'apples'
    const quantity = 5
    
    // 🔧 FIX: Display "You have 5 apples" using template literals
    function Inventory() {
      return <p>FIX_ME</p>
    }
    
    render(<Inventory />)
    expect(screen.getByText('You have 5 apples')).toBeInTheDocument()
  })

})

describe('JSX Exercises - Attributes and Props', () => {

  it('Exercise 9: Set className attribute', () => {
    const buttonClass = 'primary-btn'
    
    // 🔧 FIX: Add the className attribute using the buttonClass variable
    function Button() {
      return <button>Click me</button>
    }
    
    render(<Button />)
    expect(screen.getByRole('button')).toHaveClass('primary-btn')
  })

  it('Exercise 10: Set multiple attributes', () => {
    const inputId = 'email-input'
    const placeholderText = 'Enter your email'
    
    // 🔧 FIX: Add id and placeholder attributes using the variables
    function EmailInput() {
      return <input type="email" />
    }
    
    render(<EmailInput />)
    const input = screen.getByPlaceholderText('Enter your email')
    expect(input).toHaveAttribute('id', 'email-input')
  })

  it('Exercise 11: Set style attribute with object', () => {
    const textColor = 'red'
    const fontSize = '20px'
    
    // 🔧 FIX: Add a style object with color and fontSize properties
    function StyledText() {
      return <span>Styled text</span>
    }
    
    render(<StyledText />)
    const element = screen.getByText('Styled text')
    expect(element).toHaveStyle({ color: 'red', fontSize: '20px' })
  })

  it('Exercise 12: Boolean attribute', () => {
    const isDisabled = true
    
    // 🔧 FIX: Add the disabled attribute based on isDisabled variable
    function DisabledButton() {
      return <button>Submit</button>
    }
    
    render(<DisabledButton />)
    expect(screen.getByRole('button')).toBeDisabled()
  })

})

describe('JSX Exercises - Lists and Keys', () => {

  it('Exercise 13: Render a list of items', () => {
    const fruits = ['Apple', 'Banana', 'Cherry']
    
    // 🔧 FIX: Render each fruit as an <li> element inside <ul>
    // Hint: Use .map() and don't forget the key prop!
    function FruitList() {
      return (
        <ul>
          <li>FIX_ME</li>
        </ul>
      )
    }
    
    render(<FruitList />)
    expect(screen.getByText('Apple')).toBeInTheDocument()
    expect(screen.getByText('Banana')).toBeInTheDocument()
    expect(screen.getByText('Cherry')).toBeInTheDocument()
  })

  it('Exercise 14: Render a list of objects', () => {
    const users = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Charlie' }
    ]
    
    // 🔧 FIX: Render each user's name as an <li> element
    // Use the user's id as the key
    function UserList() {
      return (
        <ul>
          <li>FIX_ME</li>
        </ul>
      )
    }
    
    render(<UserList />)
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
    expect(screen.getByText('Charlie')).toBeInTheDocument()
  })

})

describe('JSX Exercises - Conditional Rendering', () => {

  it('Exercise 15: Conditional rendering with &&', () => {
    const showMessage = true
    
    // 🔧 FIX: Only render the <p> tag if showMessage is true
    // Hint: Use the && operator
    function ConditionalMessage() {
      return (
        <div>
          <p>This should not show</p>
        </div>
      )
    }
    
    render(<ConditionalMessage />)
    expect(screen.getByText('Secret message!')).toBeInTheDocument()
  })

  it('Exercise 16: Render different elements based on condition', () => {
    const userRole = 'admin'
    
    // 🔧 FIX: Render <h1>Admin Panel</h1> if userRole is 'admin'
    // otherwise render <h1>User Dashboard</h1>
    function Dashboard() {
      return <h1>FIX_ME</h1>
    }
    
    render(<Dashboard />)
    expect(screen.getByRole('heading')).toHaveTextContent('Admin Panel')
  })

  it('Exercise 17: Render nothing conditionally', () => {
    const isVisible = false
    
    // 🔧 FIX: Return null if isVisible is false, otherwise return the <div>
    function MaybeVisible() {
      return <div data-testid="visible-box">I am visible</div>
    }
    
    render(<MaybeVisible />)
    expect(screen.queryByTestId('visible-box')).not.toBeInTheDocument()
  })

})

describe('JSX Exercises - Fragments and Structure', () => {

  it('Exercise 18: Use a Fragment to return multiple elements', () => {
    // 🔧 FIX: Return both <h1> and <p> without wrapping them in a <div>
    // Hint: Use <></> or <React.Fragment>
    function MultipleElements() {
      return (
        <div>
          <h1>Title</h1>
          <p>Description</p>
        </div>
      )
    }
    
    const { container } = render(<MultipleElements />)
    expect(container.querySelector('div')).toBeNull()
    expect(screen.getByRole('heading')).toHaveTextContent('Title')
    expect(screen.getByText('Description')).toBeInTheDocument()
  })

  it('Exercise 19: Nested JSX structure', () => {
    const cardTitle = 'My Card'
    const cardContent = 'This is the card content.'
    
    // 🔧 FIX: Create a proper card structure with the variables
    function Card() {
      return (
        <div className="card">
          <h2>FIX_ME</h2>
          <p>FIX_ME</p>
        </div>
      )
    }
    
    render(<Card />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('My Card')
    expect(screen.getByText('This is the card content.')).toBeInTheDocument()
  })

})

describe('JSX Exercises - HTML to JSX Conversion', () => {

  it('Exercise 20: Convert HTML class to className', () => {
    // 🔧 FIX: This HTML uses "class" but JSX needs "className"
    function HTMLtoJSX() {
      // This will cause an error or warning - fix it!
      return <div class="container">Content</div>
    }
    
    render(<HTMLtoJSX />)
    expect(screen.getByText('Content')).toHaveClass('container')
  })

  it('Exercise 21: Convert HTML for to htmlFor', () => {
    // 🔧 FIX: In JSX, the "for" attribute should be "htmlFor"
    function LabeledInput() {
      return (
        <div>
          <label for="username">Username:</label>
          <input id="username" type="text" />
        </div>
      )
    }
    
    render(<LabeledInput />)
    expect(screen.getByLabelText('Username:')).toBeInTheDocument()
  })

  it('Exercise 22: Self-closing tags', () => {
    // 🔧 FIX: In JSX, tags without children must be self-closing
    // Fix the img and br tags
    function SelfClosingTags() {
      return (
        <div>
          <img src="test.jpg" alt="Test image"></img>
          <br></br>
          <input type="text"></input>
        </div>
      )
    }
    
    render(<SelfClosingTags />)
    expect(screen.getByAltText('Test image')).toBeInTheDocument()
  })

})

