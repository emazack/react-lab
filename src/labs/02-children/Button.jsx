/**
 * CONCEPT: props.children
 * DEFINITION: A special prop that automatically captures everything placed 
 * between the component's opening and closing tags.
 * USE CASE: Best for "Wrapper" components or Layouts where you don't know 
 * in advance what content (text, HTML, or other components) will be inside.
 */

/**
 * 📝 CHEAT SHEET: PROPS VS CHILDREN (Real-world use cases)
 * * 1. USE PROPS WHEN:
 * - You have "Atomic" data (strings, numbers, booleans, functions).
 * - The component should control HOW the data is displayed.
 * - You want a strict, predictable structure (e.g., an Avatar always has a name and image).
 * * Example: <UserAvatar name="Mario" img="url" />
 * * * 2. USE CHILDREN WHEN:
 * - The component is a "Wrapper" or "Container" (Layouts, Cards, Modals).
 * - You don't know what's going inside in advance (text? images? forms?).
 * - You want to allow "Component Composition" (nesting components inside each other).
 * * Example: <Card> <button>Click</button> <p>Any content</p> </Card>
 */

function Button (props) {
    return (
        <button type="button">{props.children}</button>
    )
}

export default Button