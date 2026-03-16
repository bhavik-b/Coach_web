---
name: react-hook-form
description: Use React Hook Form strictly per official docs (react-hook-form.com/docs) and the project's FormField and common form helper (combineRules, CommonValidationFunction). Use when building or refactoring forms, adding form validation, or when the user mentions FormField, formValidationHelper, or form validation.
---

# React Hook Form — Strict Rules + Project Form Helper and FormField

**Mandatory:** Read and follow the [official React Hook Form documentation](https://react-hook-form.com/docs). All official API rules apply strictly; the rules below summarize and extend them. This project also uses a shared **FormField** and **common form helper** — use them as specified.

---

## Official RHF rules (follow strictly)

Reference: https://react-hook-form.com/docs (useForm, register, formState, handleSubmit, Controller).

- **defaultValues:** Always provide `defaultValues` in `useForm()` for the entire form. Do not use `undefined` as a default value. All registered field names should have a value in `defaultValues` so `isDirty` and form state work correctly.
- **Validation mode:** Prefer default `mode: 'onSubmit'`. Avoid `mode: 'onChange'` unless necessary (performance impact). Use `onBlur` or `onTouched` for earlier feedback if needed.
- **useEffect and useForm:** Do not put the full `methods` object in a `useEffect` dependency array; use only the method you need (e.g. `[methods.reset]`) or destructure (e.g. `const { reset } = useForm(); ... [reset]`) to avoid infinite loops.
- **formState:** Destructure `formState` (or the properties you need) before render so the Proxy can subscribe. Do not rely on conditional access like `formState.isValid` only inside JSX. In `useEffect`, depend on the entire `formState`, not `formState.errors`.
- **register:** Field `name` is required and unique (except native radio/checkbox). Use dot syntax for nested/array fields (e.g. `items.0.name`). Keep static names; do not change name on each render. Disabled inputs yield `undefined` in form values.
- **Controller vs register:** Use `register` for native/uncontrolled inputs; use `Controller`/useController for controlled or custom components. In this project, prefer **FormField** when it supports the type.
- **setValue in children:** If a child calls `setValue` in `useEffect`, guard with `formState.isReady` to avoid initialization issues.
- **Conditional fields:** With `shouldUnregister: true`, conditionally rendered inputs must be in a tree where RHF can detect unmount (e.g. parent uses `useWatch` so the input is under a component that receives `control`). Avoid conditional input driven only by local state in a parent that doesn’t pass `control` down.

---

## 1. Form structure

- **Root**: Create form state with `useForm({ defaultValues: { ... } })` and wrap the form UI with `<FormProvider {...methods}>`.
- **Submit**: Use `methods.handleSubmit(onSubmit)` on the `<form>` or submit button.
- **Child components** that need the form API must be **inside** `FormProvider` and use `useFormContext()` (and optionally `useWatch`).

```tsx
import { FormProvider, useForm } from 'react-hook-form'
import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'

const methods = useForm({ defaultValues: { name: '', email: '' } })

<FormProvider {...methods}>
  <form onSubmit={methods.handleSubmit((data) => { ... })}>
    <FormField name="name" label="Name" validateRule={{ required: true }} />
    <FormField name="email" type="email" label="Email" validateRule={{ required: true }} />
  </form>
</FormProvider>
```

## 2. How the common form helper and FormField work together (the “mix”)

- **FormField** (in `@/components/crud/commonHelper/formValidation/FormField.tsx`) uses **useFormContext()** to get `register`, `control`, and `formState.errors`.
- It builds validation by calling **combineRules** from **formValidationHelper** (`formValidationHelper.ts`):
  - **combineRules({ rules, validateRule })** merges:
    - **rules**: react-hook-form `RegisterOptions` (e.g. `min`, `max`, custom `validate`).
    - **validateRule**: project-specific options passed into **CommonValidationFunction** (required, validType, minLength, maxLength, optionalRequired, date rules, file rules, etc.).
- So: **FormField** → **combineRules** → **CommonValidationFunction** + any custom **rules.validate**. Use **FormField** for all standard field types so this mix is applied consistently.

## 3. Using FormField

Import:

```ts
import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'
```

Required: **name**. Common props:

- **name** (required): Field name.
- **type**: `text` | `email` | `number` | `tel` | `textarea` | `select` | `switch` | `otp` | `date` | `checkbox` | etc. Default `text`.
- **label**: String or custom React node/component for the label.
- **errorName**: Override the name used in error messages (e.g. “Permission Type” instead of field name).
- **validateRule**: Project validation (see below).
- **rules**: Extra react-hook-form `RegisterOptions`; merged with the result of the common helper.
- **options**: For `type="select"`, the list of options.
- **placeholder**, **disabled**, **className**, **rows**, **length** (for OTP), etc.: Passed through to the underlying input.

## 4. validateRule (common form helper options)

**validateRule** is passed into **combineRules** and drives **CommonValidationFunction**. Typical keys:

| Key | Meaning |
|-----|--------|
| `required` | boolean or expression (e.g. `sessionsEnabled`) — “X is required” |
| `name` | Display name in error messages |
| `validType` | `'email'` \| `'phone'` \| `'number'` \| `'url'` \| `'alphabetical'` \| etc. |
| `minLength` / `maxLength` | Length checks (strings) |
| `optionalRequired` | Show as required only when another field matches a value |
| `fixedDate` / `fixedPastDate` | Date rules (no future / no past) |
| `fileSize` / `fileType` | File validation |
| `stopMode: true` | Skip validation (e.g. disabled section) |

Examples:

```tsx
<FormField name="email" label="Email" validateRule={{ required: true, name: 'Email' }} />
<FormField name="email" type="email" label="Email" validateRule={{ required: true, validType: 'email', name: 'Email' }} />
<FormField name="totalSessions" type="number" label="Total Sessions" validateRule={{ required: sessionsEnabled }} />
<FormField name="type" label="Permission Type" validateRule={{ required: true, name: 'Permission Type' }} placeholder="Select permission type" />
```

## 5. Conditional fields and OptionalFormField

- **useWatch** + **setValue** from **useFormContext()** when a field depends on another (e.g. toggle or select).
- **OptionalFormField** (same module as FormField) renders children only when the watched field matches a value.

```tsx
import { FormField, OptionalFormField } from '@/components/crud/commonHelper/formValidation/FormField'

const { control, setValue } = useFormContext()
const sessionsEnabled = useWatch({ control, name: 'sessionsEnabled', defaultValue: true })

<FormField name="sessionsEnabled" type="switch" label="Sessions" />
{sessionsEnabled && (
  <>
    <FormField name="totalSessions" type="number" validateRule={{ required: true }} />
    <FormField name="sessionsLeft" type="number" validateRule={{ required: true }} />
  </>
)}

<OptionalFormField name="sessionType" value="physical">
  <FormField name="location" label="Location" validateRule={{ required: true }} />
</OptionalFormField>
```

## 6. When to use Controller vs FormField

- **FormField** already uses **Controller** for `select`, `switch`, and `otp`; for those types, use FormField so **combineRules** and error display stay consistent.
- Only use **Controller** or **register** directly when you have a custom control that FormField doesn’t support and you still want to plug into the same form context (and manually wire errors if needed).

## 7. Types and files

- **FormField props**: `FormFieldProps` in `@/types/form.types.ts`.
- **Validation types**: `CommonValidationProps`, `CombineRulesProps` in `@/types/form.types.ts`.
- **Helper**: `combineRules` in `src/components/crud/commonHelper/formValidation/formValidationHelper.ts`.
- **Common validation logic**: `CommonValidationFunction` in `src/components/crud/commonHelper/formValidation/CommonValidationFunction.ts`.

When adding or changing form validation, prefer extending **validateRule** and the common helper so all forms using FormField benefit.

---

## Official documentation (required reading)

Follow the official React Hook Form docs for anything not covered above:

- [useForm](https://react-hook-form.com/docs/useform) — defaultValues, mode, reValidateMode, resolver, disabled, useEffect deps
- [register](https://react-hook-form.com/docs/useform/register) — name, validation options, valueAsNumber/valueAsDate, validate
- [formState](https://react-hook-form.com/docs/useform/formstate) — isDirty, errors, isReady, subscription rules
- [handleSubmit](https://react-hook-form.com/docs/useform/handlesubmit)
- [Controller](https://react-hook-form.com/docs/usecontroller/controller) — controlled components

When in doubt, check the docs and align implementation with the official rules above.
