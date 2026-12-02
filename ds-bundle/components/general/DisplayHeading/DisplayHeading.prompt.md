DisplayHeading from @atworks/ui. Use via `window.ATWorksUI.DisplayHeading` (bundle loaded from the root `_ds_bundle.js`).

Uppercase Bebas Neue heading in brand blue. The workhorse title style: sections, cards, dialogs.

## Props

```ts
interface DisplayHeadingProps {
  /** Heading element to render. */
  as?: "h1" | "h2" | "h3" | "h4";
  /** `xl` hero (4-7.5rem), `lg` section title (2.6-4rem), `md` card title (1.8rem), `sm` label (1.3rem). */
  size?: "sm" | "md" | "lg" | "xl";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Hero

```jsx
() => <DisplayHeading as="h1" size="xl">We build it</DisplayHeading>
```

### SectionTitle

```jsx
() => <DisplayHeading>Our builds</DisplayHeading>
```

### CardTitle

```jsx
() => <DisplayHeading as="h3" size="md">Landing pages</DisplayHeading>
```

### Label

```jsx
() => <DisplayHeading as="h4" size="sm">Step 01</DisplayHeading>
```
