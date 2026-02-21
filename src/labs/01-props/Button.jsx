// Props (short for "properties") are the mechanism used to pass 
// data from a parent (App) component to a child component (Button).
// Think of them like arguments in a regular JavaScript function: 
// they allow you to make your components dynamic and reusable by 
// giving them different information to display or work with
// (In this case different text).

// Uni-directional: Data flows only one way 
// (from App to Button in this case).

// Read-only: A component should never modify its own props; they are 
// "read-only" (immutable) from the child's perspective.

function Button (props) {
    return (
        <button type="button">{props.text}</button>
    )
}

export default Button