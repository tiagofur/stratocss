# States

Style elements in different states like hover, focus, active, and more with Strato CSS state variants.

## Hover State

Apply styles when the user hovers over an element:

```html
<button class="bg-blue-500 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
  Hover me
</button>
```

### Hover Examples

```html
<!-- Background color change -->
<button class="bg-blue-500 hover:bg-blue-600">
  Background
</button>

<!-- Text color change -->
<a href="#" class="text-blue-500 hover:text-blue-700">
  Link
</a>

<!-- Border color change -->
<div class="border-2 border-gray-300 hover:border-blue-500">
  Border
</div>

<!-- Opacity change -->
<button class="opacity-100 hover:opacity-80">
  Opacity
</button>

<!-- Transform -->
<div class="hover:scale-105 transition-transform">
  Scale on hover
</div>

<!-- Multiple hover states -->
<button class="bg-blue-500 hover:bg-blue-600 hover:shadow-lg">
  Multiple effects
</button>
```

## Focus State

Style elements when they have focus:

```html
<input
  type="text"
  class="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
  placeholder="Focus me"
/>
```

### Focus Examples

```html
<!-- Border color -->
<input class="border border-gray-300 focus:border-blue-500" />

<!-- Ring offset -->
<button class="focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  Button with ring
</button>

<!-- Outline -->
<a href="#" class="focus:outline-none focus:ring-2 focus:ring-blue-500">
  Custom focus style
</a>

<!-- Background change -->
<button class="bg-gray-200 focus:bg-gray-300">
  Background on focus
</button>
```

### Focus With Dark Mode

```html
<input
  class="border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900"
/>
```

## Active State

Style elements when they are being activated (clicked/pressed):

```html
<button class="bg-blue-500 active:bg-blue-700 text-white px-6 py-2 rounded-lg">
  Press me
</button>
```

### Active Examples

```html
<!-- Background color -->
<button class="bg-blue-500 active:bg-blue-700">
  Active background
</button>

<!-- Scale effect -->
<button class="active:scale-95 transition-transform">
  Press down effect
</button>

<!-- Border -->
<div class="border-2 border-gray-300 active:border-blue-500">
  Active border
</div>
```

## Disabled State

Style disabled form elements:

```html
<button
  class="bg-blue-500 text-white px-6 py-2 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
  disabled
>
  Disabled
</button>
```

### Disabled Examples

```html
<!-- Disabled button -->
<button class="bg-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed" disabled>
  Disabled
</button>

<!-- Disabled input -->
<input
  class="border border-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
  disabled
  placeholder="Disabled input"
/>

<!-- Disabled link -->
<a
  href="#"
  class="text-blue-500 disabled:text-gray-400 disabled:cursor-not-allowed pointer-events-none"
>
  Disabled link
</a>
```

## Group Hover

Style child elements based on parent hover state:

```html
<div class="group">
  <h3 class="text-gray-900 group-hover:text-blue-500 transition-colors">
    Card Title
  </h3>
  <p class="text-gray-600 group-hover:text-gray-900">
    Changes on parent hover
  </p>
</div>
```

### Group Hover Examples

```html
<!-- Card with group hover -->
<div class="group p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
  <img src="image.jpg" class="w-full group-hover:scale-105 transition-transform" />
  <h3 class="text-lg font-semibold group-hover:text-blue-500">Title</h3>
</div>

<!-- Multiple children -->
<div class="group">
  <span class="group-hover:text-blue-500">Text 1</span>
  <span class="group-hover:text-green-500">Text 2</span>
  <span class="group-hover:text-purple-500">Text 3</span>
</div>
```

## Peer States

Style elements based on sibling state:

```html
<div>
  <input type="checkbox" id="check" class="peer" />
  <label for="check" class="peer-checked:text-blue-500 peer-checked:font-bold">
    Changes when checkbox is checked
  </label>
</div>
```

### Peer State Examples

```html
<!-- Checkbox styling -->
<div>
  <input type="checkbox" id="terms" class="peer sr-only" />
  <label
    for="terms"
    class="block w-12 h-6 bg-gray-300 rounded-full cursor-pointer peer-checked:bg-blue-500 transition-colors relative"
  >
    <span class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-6 transition-transform"></span>
  </label>
</div>

<!-- Radio buttons -->
<div>
  <input type="radio" name="option" id="opt1" class="peer" />
  <label for="opt1" class="peer-checked:bg-blue-500 peer-checked:text-white px-4 py-2 rounded">
    Option 1
  </label>
</div>

<!-- Input validation -->
<div>
  <input type="email" id="email" class="peer invalid:border-red-500 valid:border-green-500" />
  <p class="text-red-500 peer-invalid:block hidden">Please enter a valid email</p>
</div>
```

## Focus Within

Style parent when any child has focus:

```html
<div class="focus-within:ring-2 focus-within:ring-blue-500 border rounded-lg">
  <input type="text" class="border-none outline-none" />
  <button>Action</button>
</div>
```

## Focus Visible

Style elements when they receive keyboard focus:

```html
<button class="focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
  Keyboard focus only
</button>
```

This ensures focus styles only appear when using keyboard, not mouse.

## Required and Invalid

Style form elements based on validation state:

```html
<input
  type="email"
  required
  class="border border-gray-300 invalid:border-red-500 valid:border-green-500"
  placeholder="Enter email"
/>
```

## Combining States

### Multiple States

```html
<button class="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 focus:ring-2 focus:ring-blue-300">
  Multiple states
</button>
```

### Responsive States

```html
<button class="hover:bg-blue-500 md:hover:bg-blue-600 lg:hover:bg-blue-700">
  Responsive hover states
</button>
```

### Dark Mode States

```html
<button class="bg-blue-500 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-700">
  Dark mode hover
</button>
```

## Transition Utilities

Add smooth transitions to state changes:

```html
<button class="bg-blue-500 hover:bg-blue-600 transition-colors duration-200">
  Smooth color transition
</button>
```

### Transition Properties

```html
<!-- Transition all -->
<button class="hover:bg-blue-500 transition-all">

<!-- Transition specific properties -->
<button class="hover:bg-blue-500 hover:scale-105 transition-[background-color,transform]">

<!-- Transition duration -->
<button class="hover:bg-blue-500 transition-colors duration-150">

<!-- Transition timing -->
<button class="hover:bg-blue-500 transition-colors ease-in-out">

<!-- Transition delay -->
<button class="hover:bg-blue-500 transition-colors delay-100">
```

### Common Transition Patterns

```html
<!-- Smooth color change -->
<button class="bg-blue-500 hover:bg-blue-600 transition-colors">
  Button
</button>

<!-- Smooth transform -->
<div class="hover:scale-105 transition-transform">
  Card
</div>

<!-- Smooth shadow -->
<div class="shadow-md hover:shadow-lg transition-shadow">
  Hover card
</div>

<!-- Smooth everything -->
<div class="hover:bg-blue-500 hover:scale-105 hover:shadow-lg transition-all">
  Multiple effects
</div>
```

## Animation States

Use animations with state variants:

```html
<button class="hover:animate-pulse bg-blue-500 text-white">
  Pulse on hover
</button>

<div class="group">
  <span class="group-hover:animate-bounce inline-block">
    Bounce on group hover
  </span>
</div>
```

## Common Component Patterns

### Button

```html
<button
  class="px-6 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 active:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
>
  Button
</button>
```

### Input

```html
<input
  type="text"
  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all invalid:border-red-500 valid:border-green-500"
  placeholder="Enter text"
/>
```

### Card

```html
<div class="group p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
  <img src="image.jpg" class="w-full h-48 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform" />
  <h3 class="text-xl font-bold text-gray-900 group-hover:text-blue-500 transition-colors">
    Card Title
  </h3>
  <p class="text-gray-600">Card description</p>
</div>
```

### Link

```html
<a
  href="#"
  class="text-blue-500 font-medium hover:text-blue-700 underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 transition-colors"
>
  Link
</a>
```

## Best Practices

### 1. Always Add Focus Styles

```html
<!-- Good - visible focus style -->
<button class="bg-blue-500 focus:ring-2 focus:ring-blue-300">
  Accessible
</button>

<!-- Bad - no focus style -->
<button class="bg-blue-500 hover:bg-blue-600">
  Not keyboard accessible
</button>
```

### 2. Use Transitions for Smooth States

```html
<!-- Good - smooth transition -->
<button class="bg-blue-500 hover:bg-blue-600 transition-colors">
  Smooth
</button>

<!-- Avoid - abrupt change -->
<button class="bg-blue-500 hover:bg-blue-600">
  Abrupt
</button>
```

### 3. Maintain Accessibility

```html
<!-- Maintain sufficient contrast in all states -->
<button class="bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-300 text-white">
  Accessible colors
</button>
```

## Next Steps

- [Responsive Design](/guide/responsive) - Build responsive layouts
- [Dark Mode](/guide/dark-mode) - Add dark mode support
- [Utilities Reference](/utilities/spacing) - Complete utility reference

---

<Callout type="info">
  **Accessibility**: Always ensure your interactive elements have visible focus styles. Focus indicators are essential for keyboard users and screen reader users. Use `focus-visible:` to show focus styles only for keyboard navigation if desired.
</Callout>
